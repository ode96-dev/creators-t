"use client";
import React from "react";
import { Badge } from "@/components/ui/badge";

const LiveBadge = ({
  content,
  variant,
  className,
}: {
  content: string;
  variant:
    | "link"
    | "default"
    | "secondary"
    | "destructive"
    | "outline"
    | "ghost";
  className: string;
}) => {
  return (
    <Badge variant={`${variant}`} className={className}>
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive" />
      </span>
      <span className="text-muted-foreground">{content}</span>
    </Badge>
  );
};

export default LiveBadge;
