"use client";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const HeaderLink = ({
  link,
  icon: Icon,
  linkText,
}: {
  link: string;
  icon: LucideIcon;
  linkText: string;
}) => {
  return (
    <Link
      href={link}
      className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transitions-colors hover:bg-muted/50"
    >
      <Icon className="size-4" />
      <span>{linkText}</span>
    </Link>
  );
};

export default HeaderLink;
