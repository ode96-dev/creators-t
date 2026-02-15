"use client";
import { LayersPlus } from "lucide-react";
import Link from "next/link";
import React from "react";

const Logo = () => {
  return (
    <Link href={"/"} className="flex items-center gap-2 group">
      <div className="size-8 rounded-lg bg-destructive flex items-center justify-center">
        <LayersPlus className="size-4 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold">
        Crea<span className="text-destructive">tors</span>
      </span>
    </Link>
  );
};

export default Logo;
