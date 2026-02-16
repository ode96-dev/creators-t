"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import React from "react";

interface FormFieldProps {
  label: string;
  name: string;
  id: string;
  placeholder: string;
  required?: boolean;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  error?: string[];
  helperText?: string;
  textarea?: boolean;
}

const FormField = ({
  label,
  name,
  id,
  placeholder,
  required = false,
  onChange,
  error,
  helperText,
  textarea = false,
}: FormFieldProps) => {
  const commonProps = {
    id,
    name,
    placeholder,
    required,
    onChange,
    className: error
      ? "border-destructive focus-visible:ring-destructive"
      : `${textarea ? "" : "h-14"}`,
    "aria-describedby": error
      ? `${id}-error`
      : helperText
        ? `${id}-description`
        : undefined,
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={error ? "text-destructive" : ""}>
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </Label>

      {textarea ? (
        <Textarea {...commonProps} />
      ) : (
        <Input {...commonProps} type="text" />
      )}

      {helperText && !error && (
        <p id={`${id}-description`} className="text-sm text-muted-foreground">
          {helperText}
        </p>
      )}

      {error && (
        <div
          id={`${id}-error`}
          className="flex items-center gap-2 mt-1.5 animate-in fade-in slide-in-from-top-1 duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5 text-destructive"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>

          <p className="text-[13px] font-medium leading-none text-destructive">
            {error.join(", ")}
          </p>
        </div>
      )}
    </div>
  );
};

export default FormField;
