"use client";

import React, { useOptimistic, useTransition } from "react";
import { Button } from "../ui/button";
import { ChevronUpIcon, ChevronDownIcon } from "lucide-react";
import { voteProduct } from "@/lib/products/product-actions";
import { toast } from "sonner";

const VotingButtons = ({
  voteCount,
  productId,
}: {
  voteCount: number;
  productId: number;
}) => {
  const [isPending, startTransition] = useTransition();

  const [optimisticVotes, addOptimisticVote] = useOptimistic(
    voteCount,
    (state, direction: "up" | "down") => {
      const change = direction === "up" ? 1 : -1;
      return Math.max(0, state + change);
    },
  );

  const handleVote = async (direction: "up" | "down") => {
    startTransition(async () => {
      addOptimisticVote(direction);

      const result = await voteProduct(productId, direction);

      if (!result?.success) {
        toast.error(result?.message || "Failed to vote");
      }
    });
  };

  return (
    <div className="flex flex-col items-center border rounded-md bg-background overflow-hidden">
      <Button
        variant="ghost"
        size="sm"
        disabled={isPending}
        className="h-8 w-10 rounded-none hover:text-orange-600 hover:bg-orange-50 disabled:opacity-50"
        onClick={() => handleVote("up")}
      >
        <ChevronUpIcon className="size-5" />
      </Button>

      <span className="py-1 text-xs font-bold tabular-nums border-y w-full text-center bg-muted/30">
        {optimisticVotes}
      </span>

      <Button
        variant="ghost"
        size="sm"
        disabled={isPending}
        className="h-8 w-10 rounded-none hover:text-blue-600 hover:bg-blue-50 disabled:opacity-50"
        onClick={() => handleVote("down")}
      >
        <ChevronDownIcon className="size-5" />
      </Button>
    </div>
  );
};

export default VotingButtons;
