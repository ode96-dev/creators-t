"use client";

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import { BuildingIcon } from "lucide-react";
import React from "react";

const HeaderUserButton = () => {
  return (
    <UserButton>
      <UserButton.UserProfilePage
        label="My Organization"
        labelIcon={<BuildingIcon className="size-4" />}
        url="organizations"
      >
        <div className="p-4">
          <h2 className="text-lg font-semibold mb-4">Manage Organizations</h2>
          <OrganizationSwitcher
            hidePersonal={true}
            afterCreateOrganizationUrl="/submit"
            afterSelectOrganizationUrl="/submit"
            appearance={{
              elements: {
                rootBox: "w-full",
              },
            }}
          />
        </div>
      </UserButton.UserProfilePage>
    </UserButton>
  );
};

export default HeaderUserButton;
