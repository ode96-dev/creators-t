"use client";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

const ButtonLink = ({
  size,
  className,
  link,
  linkText,
  variant,
}: {
  size:
    | "default"
    | "xs"
    | "sm"
    | "lg"
    | "icon"
    | "icon-xs"
    | "icon-sm"
    | "icon-lg"
    | null;
  className?: string;
  link: string;
  linkText: string;
  variant?:
    | "default"
    | "link"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | null
    | undefined;
}) => {
  return (
    <Button
      asChild
      size={size}
      className={cn(className, "rounded-xs")}
      variant={variant}
    >
      <Link href={link}>{linkText}</Link>
    </Button>
  );
};

export default ButtonLink;
