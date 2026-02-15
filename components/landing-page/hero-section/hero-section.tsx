"use client";
import React from "react";
import LiveBadge from "@/components/shared/live-badge";
import ButtonLink from "@/components/shared/button-link";
import { statData } from "@/lib/constants/stats";
import StatsCard from "./stats-card";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center lg:py-24 py-12 text-center">
          <LiveBadge
            content={"Join thousands of creators sharing their work."}
            variant={"outline"}
            className="px-4 py-2 mb-8 text-sm backdrop-blur-sm"
          />
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-5xl">
            Share what you have built and discover what&apos;s launching!
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            a community platform for creators to showcase their apps, AI tools,
            SaaS products, and creative projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <ButtonLink
              size={"lg"}
              className={"text-base px-8 shadow-lg"}
              link={"/create"}
              linkText={"Share your Projects"}
              variant={"destructive"}
            />
            <ButtonLink
              size={"lg"}
              className={"text-base px-8 shadow-lg"}
              link={"/explore"}
              linkText={"Explore Projects"}
              variant={"outline"}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-2xl w-full">
            {statData.map((stat) => (
              <StatsCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
