"use client";

import React, { useState } from "react";
import Link from "next/link";
import { InferSelectModel } from "drizzle-orm";
import {
  Star,
  CheckCircle2,
  Trash2,
  XCircle,
  CalendarIcon,
  UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { products } from "@/db/schema";
import {
  approveProduct,
  deleteProduct,
  rejectProduct,
} from "@/lib/products/product-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import VotingButtons from "./voting-buttons";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Product = InferSelectModel<typeof products>;

const ProductCard = ({
  product,
  isAdmin,
}: {
  product: Product;
  isAdmin?: boolean;
}) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const tagCount = product.tags?.length || 0;

  const handleApprove = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const result = await approveProduct(product.id);
    if (result.success) {
      toast.success("Product approved successfully");
    } else {
      toast.error(result.message || "Failed to approve product");
    }
  };

  const handleReject = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const result = await rejectProduct(product.id);
    if (result.success) {
      toast.success("Product rejected");
    } else {
      toast.error(result.message || "Failed to reject product");
    }
  };

  const openDeleteDialog = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      const result = await deleteProduct(product.id);
      if (result.success) {
        toast.success("Product deleted permanently");
      } else {
        toast.error(result.message || "Failed to delete product");
      }
    } catch {
      toast.error("An error occurred during deletion");
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  return (
    <>
      <Link
        href={`/products/${product.slug}`}
        className="group relative flex flex-col overflow-hidden border border-border/50 bg-card transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary/20 rounded-xl"
        aria-label={`View ${product.name}`}
      >
        <Card className="border-none shadow-none bg-transparent">
          {product.voteCount > 100 && (
            <div className="absolute right-0 top-0 z-20">
              <div className="flex items-center gap-1 rounded-bl-xl bg-amber-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-600 border-l border-b border-amber-500/10">
                <Star className="size-3 fill-current" />
                <span>Featured</span>
              </div>
            </div>
          )}

          <CardHeader className="flex-1 pb-4 pt-6 relative z-10">
            <div className="flex items-start gap-5">
              <VotingButtons
                productId={product.id}
                voteCount={product.voteCount}
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <CardTitle className="text-[1.1rem] font-bold tracking-tight text-foreground/90 group-hover:text-primary transition-colors duration-300 line-clamp-1">
                    {product.name}
                  </CardTitle>
                  {isAdmin && (
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[9px] uppercase px-1 h-4",
                        product.status === "pending" &&
                          "border-amber-500/50 text-amber-600",
                        product.status === "accepted" &&
                          "border-emerald-500/50 text-emerald-600",
                        product.status === "rejected" &&
                          "border-rose-500/50 text-rose-600",
                      )}
                    >
                      {product.status}
                    </Badge>
                  )}
                </div>

                <CardDescription className="text-sm leading-relaxed line-clamp-2 text-muted-foreground/80 font-medium">
                  {product.description}
                </CardDescription>

                {isAdmin && (
                  <div className="mt-3 space-y-1.5 border-t border-border/40 pt-3">
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <CalendarIcon className="size-3" />
                      <span>
                        Submitted On:{" "}
                        {product.createdAt
                          ? format(new Date(product.createdAt), "MMM d, yyyy")
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <CalendarIcon className="size-3" />
                      <span>
                        Approved On:{" "}
                        {product.approvedAt
                          ? format(new Date(product.approvedAt), "MMM d, yyyy")
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <UserIcon className="size-3" />
                      <span className="truncate">
                        Submitted By: {product.submittedBy}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>

          <CardFooter className="relative z-10 flex items-center justify-between pt-0 pb-5 px-6">
            <div className="flex flex-wrap gap-1.5">
              {isAdmin ? (
                <div className="flex gap-2">
                  {product.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-7 px-2 text-[10px] bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-500/20"
                        onClick={handleApprove}
                      >
                        <CheckCircle2 className="mr-1 size-3" /> Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-7 px-2 text-[10px] bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border-amber-500/20"
                        onClick={handleReject}
                      >
                        <XCircle className="mr-1 size-3" /> Reject
                      </Button>
                    </>
                  )}
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-7 px-2 text-[10px] bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 border-rose-500/20"
                    onClick={openDeleteDialog}
                  >
                    <Trash2 className="mr-1 size-3" /> Delete
                  </Button>
                </div>
              ) : (
                <>
                  {product.tags?.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="rounded-full border-transparent px-2.5 py-0 text-[10px] font-bold bg-secondary/60 text-secondary-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {tagCount > 2 && (
                    <span className="text-[10px] font-bold text-muted-foreground/50 self-center px-1">
                      +{tagCount - 2}
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="text-[10px] font-bold uppercase tracking-widest text-primary opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
              View Project →
            </div>
          </CardFooter>
        </Card>
      </Link>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete{" "}
              <strong>{product.name}</strong> and remove its data from our
              servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete Product"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default ProductCard;
