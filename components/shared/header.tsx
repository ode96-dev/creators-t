"use client";

import React, { Suspense, useState } from "react";
import Logo from "./logo";
import HeaderLink from "./header-link";
import { Compass, HomeIcon, Menu, X } from "lucide-react";
import ButtonLink from "./button-link";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import HeaderLoadingIcon from "./header-loading-icon";
import HeaderUserButton from "./header-user-button";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 justify-start">
          <Logo />
        </div>

        <nav className="hidden md:flex items-center justify-center gap-1 lg:gap-2">
          <HeaderLink link="/" icon={HomeIcon} linkText="Home" />
          <HeaderLink link="/explore" icon={Compass} linkText="Explore" />
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
          <Suspense fallback={<HeaderLoadingIcon />}>
            {" "}
            <SignedOut>
              <div className="hidden items-center gap-2 sm:flex">
                <SignInButton mode="modal">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="sm">Sign Up</Button>
                </SignUpButton>
              </div>
            </SignedOut>
            <SignedIn>
              <div className="flex items-center gap-4">
                <div className="hidden sm:block">
                  <ButtonLink
                    size="sm"
                    link="/submit"
                    linkText="Submit Project"
                  />
                </div>
                <HeaderUserButton />
              </div>
            </SignedIn>
          </Suspense>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden border-b bg-background transition-all duration-300 ease-in-out",
          isMobileMenuOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 overflow-hidden",
        )}
      >
        <div className="flex flex-col gap-2 p-4">
          <HeaderLink link="/" icon={HomeIcon} linkText="Home" />
          <HeaderLink link="/explore" icon={Compass} linkText="Explore" />

          <hr className="my-2 border-border/40" />
          <Suspense fallback={<HeaderLoadingIcon />}>
            <SignedIn>
              <ButtonLink
                size="sm"
                link="/submit"
                linkText="Submit Project"
                className="w-full justify-center"
              />
            </SignedIn>

            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="outline" className="w-full">
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button className="w-full">Sign Up</Button>
              </SignUpButton>
            </SignedOut>
          </Suspense>
        </div>
      </div>
    </header>
  );
};

export default Header;
