import React from "react";
import Title from "../Title";
import { getBanner } from "@/sanity/queries";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import Container from "../Container";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ChevronRightIcon } from "lucide-react";

const HomeBanner = async () => {
  const data = await getBanner();

  return (
    <div className="w-full">
      <Carousel className="w-full relative">
        <CarouselContent>
          {data.map((banner) => (
            <CarouselItem
              key={banner._id}
              className="relative w-full h-auto min-h-[480px] lg:min-h-[550px] max-h-[600px] px-0"
            >
              {banner?.image && (
                <Image
                  src={urlFor(banner?.image).url()}
                  alt="bannerImage"
                  width={2000}
                  height={1500}
                  className="w-full h-full object-cover opacity-90"
                />
              )}
              <div className="absolute inset-0 bg-darkColor/20">
                <Container className="relative h-full">
                  <div className="relative h-full py-20 space-y-5 lg:space-y-10 px-4">
                    <Badge className="py-1 text-black bg-gray-200 uppercase text-xs hover:text-white font-bold">
                      {banner.title}
                    </Badge>
                    <div>
                      <Title className="max-w-xl font-semibold text-4xl">
                        {banner.description}
                      </Title>
                      <p className="mt-5 font-medium text-lg">
                        Get incredible deals, up to{" "}
                        <span className="font-bold">
                          {banner.discountAmount}%
                        </span>{" "}
                        off
                      </p>
                    </div>
                    <Button className="bg-white text-black w-40 font-bold hover:bg-black hover:text-white py-6 hoverEffect">
                      Order Now <ChevronRightIcon className="ml-2 h-4 w-4" />
                    </Button>

                    {/* Navigation arrows positioned at the bottom of the content area */}
                    <div className="absolute bottom-20 left-4 flex gap-2 z-10">
                      <CarouselPrevious className="relative left-0 right-0 translate-x-0 translate-y-0 h-10 w-10" />
                      <CarouselNext className="relative left-0 right-0 translate-x-0 translate-y-0 h-10 w-10" />
                    </div>
                  </div>
                </Container>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default HomeBanner;
