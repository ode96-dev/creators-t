"use client";

import { PackageOpen } from "lucide-react";
import React from "react";

const EmptyState = ({ message }: { message: string }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-100 text-center border-2 border-dashed rounded-xl border-muted bg-muted/10">
      <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-muted">
        <PackageOpen className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-foreground">
        No Products Found
      </h3>
      <p className="max-w-sm mt-2 text-sm text-muted-foreground">{message}</p>
    </div>
  );
};

export default EmptyState;
