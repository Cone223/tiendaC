import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
interface Props {
  className?: string;
}

const Logo = ({ className }: Props) => {
  return (
    <Link href={"/"}>
      <h2
        className={cn(
          "text-2xl text-darkColor font-black tracking-wider uppercase hover:text-darkRed hoverEffect group font-sans",
          className
        )}
      >
        Techno
        <span className="text-darkRed group-hover:text-darkColor hoverEffect">
          x
        </span>
      </h2>
    </Link>
  );
};

export default Logo;
