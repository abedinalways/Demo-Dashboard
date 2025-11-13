import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Camera, CloudDownload } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function EditProfile() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-semibold text-xl md:text-2xl capitalize">
        edit profile
      </h1>
      <div>
        {/* top banner section */}
        <div className="relative">
          <div className="bg-gray-400 h-40 md:h-64 rounded-lg "></div>

          <div className="absolute -bottom-10 sm:-bottom-10 md:-bottom-24 left-4 sm:left-4 md:left-8">
            <Image
              src="/images/user.jpg"
              alt="User Image"
              width={100}
              height={100}
              className="rounded-full w-28 h-28 md:w-[150px] md:h-[150px] object-cover border-4 border-slate-100 shadow-md"
            />
            <div className="flex items-center justify-center w-12 h-12 bg-black text-white rounded-full border-2 border-slate-100 absolute bottom-2 -right-1">
              <Camera />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-col md:flex-col lg:flex-row items-start sm:items-start md:items-start justify-between gap-2 pt-16 sm:pt-28 md:pt-28 lg:pt-10 pb-5 pr-5 md:pl-0">
          <div className="flex-1 sm:flex-1 md:flex-2 lg:flex-3 xl:flex-2 2xl:flex-1 hidden md:block"></div>
          <div className="md:flex-5 md:pl-0">
            <h1 className="text-2xl md:text-3xl font-semibold capitalize">
              ali eyad
            </h1>
            <p className="text-sm md:text-lg font-normal text-[#444950]">
              Owner of Carflex Company
            </p>
          </div>
          <Button className="bg-[#1141CB] mt-4 md:mt-0 cursor-pointer capitalize">
            <Link href="/edit-profile">save changes</Link>
          </Button>
        </div>
        {/* input fields */}
        <form action="" className="mt-8 md:mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* contact details */}
            <div className="flex flex-col gap-3">
              <h4 className="capitalize text-lg font-semibold">
                contact details
              </h4>

              <div className="flex flex-col gap-3">
                {/* business location */}
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="businessLocation"
                    className="text-sm text-[#B4B4B4] capitalize"
                  >
                    business location
                  </Label>
                  <Input
                    id="businessLocation"
                    type="text"
                    placeholder="Your business location"
                  />
                </div>
                {/* email */}
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="email"
                    className="text-sm text-[#B4B4B4] capitalize"
                  >
                    email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Your email address"
                  />
                </div>
                {/* phone */}
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="phone"
                    className="text-sm text-[#B4B4B4] capitalize"
                  >
                    phone
                  </Label>
                  <Input id="phone" type="text" placeholder="xxxxxxxxxxx" />
                </div>
              </div>
            </div>

            {/* personal information */}
            <div className="flex flex-col gap-3">
              <h4 className="capitalize text-lg font-semibold">
                personal information
              </h4>

              <div className="flex flex-col gap-3">
                {/* date of birth */}
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="dob"
                    className="text-sm text-[#B4B4B4] capitalize"
                  >
                    date of birthday
                  </Label>
                  <Input id="dob" type="date" />
                </div>
                {/* address */}
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="address"
                    className="text-sm text-[#B4B4B4] capitalize"
                  >
                    address
                  </Label>
                  <Input id="address" type="text" />
                </div>
                {/* nid */}
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="nid"
                    className="text-sm text-[#B4B4B4] capitalize"
                  >
                    NID
                  </Label>
                  <Input id="nid" type="text" />
                </div>
              </div>
            </div>

            {/* about */}
            <div className="flex flex-col gap-3 md:col-span-2">
              <h4 className="capitalize text-lg font-semibold">about</h4>

              <Textarea placeholder="Type your about here." cols={10} />
            </div>
            {/* license */}
            <div className="flex flex-col gap-3 md:col-span-2">
              <h4 className="capitalize text-lg font-semibold">licenses</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col items-center justify-center gap-3 border border-dashed border-[#1E90FF] rounded-md p-10">
                  <CloudDownload size={48} color="#1E90FF" />
                  <div className="flex flex-col gap-2">
                    <p className="text-[#B4B4B4] text-sm font-normal capitalize text-center">
                      upload your license front photo
                    </p>
                    <p className="text-[#B4B4B4] text-xs font-normal text-center">
                      Only support .jpg, .png, .svg and zip files
                    </p>
                  </div>
                  <div>
                    <Button className="bg-[#1E90FF] capitalize">
                      click to upload
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 border border-dashed border-[#1E90FF] rounded-md p-10">
                  <CloudDownload size={48} color="#1E90FF" />
                  <div className="flex flex-col gap-2">
                    <p className="text-[#B4B4B4] text-sm font-normal capitalize text-center">
                      upload your license back photo
                    </p>
                    <p className="text-[#B4B4B4] text-xs font-normal text-center">
                      Only support .jpg, .png, .svg and zip files
                    </p>
                  </div>
                  <div>
                    <Button className="bg-[#1E90FF] capitalize">
                      click to upload
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
