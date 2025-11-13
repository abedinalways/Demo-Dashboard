import { Button } from "@/components/ui/button";
import { CalendarDays, FileText, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Profile() {
  const description = `Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Obcaecati commodi minus magni, rem, animi voluptatum officiis
                nostrum praesentium totam non modi ipsum porro nulla tempore
                error quas dolor est! Debitis laborum deleniti aliquid nisi
                voluptatum doloremque dolorum unde, maxime quia eveniet animi ab
                sequi assumenda recusandae eaque iste quo laboriosam, amet ipsa
                odio. Possimus nostrum vero sunt id harum dolor dolorum sed ab
                fugiat dolores aperiam necessitatibus maiores, impedit a tempore
                consectetur excepturi temporibus eaque at.`;

  const splitIntoTwoParagraphs = (text) => {
    if (!text) return [];

    const minLength = 200;
    const midpoint = Math.floor(text?.length / 2);

    let splitIndex = midpoint;

    for (let i = midpoint; i >= minLength; i--) {
      if (text[i] === "." || text[i] === "!" || text[i] === "?") {
        if (text[i + 1] === " " || i === text.length - 1) {
          splitIndex = i + 1;
          break;
        }
      }
    }

    if (splitIndex === midpoint) {
      splitIndex = midpoint;
    }

    if (splitIndex < minLength) splitIndex = minLength;

    if (splitIndex > text.length - minLength)
      splitIndex = text.length - minLength;

    const paragraph1 = text.substring(0, splitIndex).trim();
    const paragraph2 = text.substring(splitIndex).trim();

    return [paragraph1, paragraph2].filter((p) => p.length > 0);
  };

  const paragraphs = splitIntoTwoParagraphs(description);
  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-semibold text-xl md:text-2xl capitalize">
        My profile
      </h1>
      <div>
        <div className="relative">
          <div className="bg-gray-400 h-40 md:h-64 rounded-lg "></div>

          <div className="absolute -bottom-10 sm:-bottom-10 md:-bottom-24 left-4 sm:left-4 md:left-8">
            <Image
              src="/images/user.jpg"
              alt="User Image"
              width={100}
              height={100}
              className="rounded-full w-28 h-28 md:w-[150px] md:h-[150px] object-cover border-4 border-white shadow-md"
            />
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
            <Link href="/edit-profile">edit profile</Link>
          </Button>
        </div>

        <div className="mt-8 md:mt-0">
          <div className="flex flex-col sm:flex-col md:flex-col lg:flex-row items-start justify-between gap-8 md:gap-16 w-full">
            {/* about us */}
            <div className="w-full sm:w-full md:w-full">
              <h4 className="text-lg font-semibold mb-4">About Us</h4>
              <div className="space-y-6">
                {paragraphs.map((text, index) => (
                  <p
                    key={index}
                    className="leading-relaxed text-base text-[#62676C]"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>
            {/* contact details */}
            <div className="flex flex-col gap-6 md:gap-8 w-full sm:w-full md:w-full">
              <div className="flex flex-col items-start gap-3">
                <h4 className="text-lg font-semibold">Contact Details</h4>
                <div className="flex flex-col items-start gap-4 text-sm md:text-base">
                  <div className="flex items-start gap-1">
                    <MapPin className="text-[#1141CB] w-4 h-4 mt-1 flex-shrink-0" />
                    <p className="font-semibold">
                      Business Location:
                      <span className="font-normal text-[#62676C] capitalize break-words ml-2">
                        4319 wakefield street, philadelphia, pa 19126
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="text-[#1141CB] w-4 h-4 flex-shrink-0" />
                    <p className="font-semibold">
                      Email:
                      <span className="font-normal text-[#62676C] ml-2">
                        carflex@gmail.com
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="text-[#1141CB] w-4 h-4 flex-shrink-0" />
                    <p className="font-semibold">
                      Phone:
                      <span className="font-normal text-[#62676C] ml-2">
                        183454389
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3">
                <h4 className="text-lg font-semibold">Personal Informations</h4>
                <div className="flex flex-col items-start gap-4 text-sm md:text-base">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="text-[#1141CB] w-4 h-4 flex-shrink-0" />
                    <p className="font-semibold">
                      Date of Birthday:
                      <span className="font-normal text-[#62676C] capitalize ml-2">
                        9th january, 1998
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-1">
                    <MapPin className="text-[#1141CB] w-4 h-4 mt-1 flex-shrink-0" />
                    <p className="font-semibold">
                      Address:
                      <span className="font-normal text-[#62676C] capitalize break-words ml-2">
                        2825 winding way, providence, ri02908
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="text-[#1141CB] w-4 h-4 flex-shrink-0" />
                    <p className="font-semibold uppercase">
                      nid:
                      <span className="font-normal text-[#62676C] normal-case ml-2">
                        183454389
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* license */}
          <div className="mt-8">
            <h4 className="text-lg font-semibold mb-4">License</h4>

            <div className="w-full flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
              <div className="w-full sm:w-1/2 bg-red-200">
                <Image
                  src="/images/licenceFront.jpg"
                  alt="licence front side image"
                  width={500}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="w-full sm:w-1/2">
                <Image
                  src="/images/licenceBack.jpg"
                  alt="licence back side image"
                  width={500}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
