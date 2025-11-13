import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

const ViewModal = ({ open, onClose, document }) => {
  if (!document) return null;
  const { provider, documentType, createdAt, expiryDate, status } = document;

  const getStatusStyles = (status) => {
    switch (status) {
      case "Pending":
        return "bg-blue-100 text-blue-600";
      case "Approved":
        return "bg-green-100 text-green-600";
      case "Expired":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose?.()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Document Details</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-4 text-sm">
          <div className="flex items-center justify-between">
            <strong>Provider:</strong>
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={provider.avatar} alt={provider.name} />
                <AvatarFallback>
                  {provider.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium text-base">{provider.name}</span>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between">
            <div>
              <strong>Document Type:</strong> {documentType}
            </div>
            <div>
              <strong>Upload Date:</strong> {createdAt}
            </div>
          </div>
          <div>
            <strong>Expiry Date:</strong> {expiryDate}
          </div>
          <div>
            <strong>Status: </strong>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(
                status
              )}`}
            >
              {status}
            </span>
          </div>
        </div>

        <DialogFooter className="mt-3">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ViewModal;
