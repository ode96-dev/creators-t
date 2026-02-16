"use client";
import React, { useActionState, useEffect } from "react";
import FormField from "../shared/forms/form-field";
import { Button } from "../ui/button";
import { addProductAction } from "@/lib/products/product-actions";
import HeaderLoadingIcon from "../shared/header-loading-icon";
import { FormState } from "@/types/form-state";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const initialState: FormState = {
  success: false,
  message: "",
  errors: undefined,
};

const ProductSubmitForm = () => {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    addProductAction,
    initialState,
  );

  const { errors, message, success } = state;

  useEffect(() => {
    if (message) {
      if (success) {
        toast.success(message, { position: "top-center" });
        router.push("/explore");
      } else {
        toast.error(message, { position: "top-center" });
      }
    }
  }, [message, router, success]);

  return (
    <form className="space-y-6" action={formAction}>
      <FormField
        label={"Product Name"}
        name={"name"}
        id={"name"}
        placeholder={"My product"}
        required
        onChange={() => {}}
        error={errors?.name}
        helperText="name your product"
        textarea={false}
      />
      <FormField
        label={"Slug"}
        name={"slug"}
        id={"slug"}
        placeholder={"my-product"}
        required
        onChange={() => {}}
        helperText={"url-friendly product name"}
        error={errors?.slug}
        textarea={false}
      />
      <FormField
        label={"Tagline"}
        name={"tagline"}
        id={"tagline"}
        placeholder={"a brief description"}
        required
        onChange={() => {}}
        helperText={"a brief description"}
        error={errors?.tagline}
        textarea={false}
      />
      <FormField
        label={"Product Description"}
        name={"description"}
        id={"description"}
        placeholder={"Tell us about your product"}
        required
        onChange={() => {}}
        helperText={"an eye catching product description"}
        error={errors?.description}
        textarea
      />
      <FormField
        label={"Website url"}
        name={"websiteUrl"}
        id={"websiteUrl"}
        placeholder={"www.my-product.com"}
        required
        onChange={() => {}}
        helperText={"your product's website"}
        error={errors?.websiteUrl}
        textarea={false}
      />
      <FormField
        label={"Tags"}
        name={"tags"}
        id={"tags"}
        placeholder={"AI,Productivity,"}
        required
        onChange={() => {}}
        helperText={"Comma Separated tags"}
        error={errors?.tags}
        textarea={false}
      />
      <Button
        type="submit"
        className="w-full h-14 hover:bg-destructive hover:text-white"
        variant={"secondary"}
      >
        {isPending ? <HeaderLoadingIcon /> : "Submit Product"}
      </Button>
    </form>
  );
};

export default ProductSubmitForm;
