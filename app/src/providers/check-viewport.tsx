import { Link } from "@notedeck/components/core/link";
import { Typography } from "@notedeck/components/core/typography";
import React from "react";
import { isMobile } from "react-device-detect";

export const CheckViewportProvider = ({ children }: React.ComponentProps<"div">) => {
  const showMobileScreen = isMobile;

  if (showMobileScreen) {
    return (
      <div className="grid h-dvh grid-rows-[auto_1fr] bg-ui-bg">
        <header className="p-10">
          <Typography variant="h1">NoteDeck</Typography>
        </header>
        <main className="m-auto max-w-sm p-10 pb-20">
          <Typography className="mb-6">
            Sorry, mobile devices are not supported <span aria-hidden>:/</span>
          </Typography>
          <Typography className="mb-6">
            To explore NoteDeck, open this page on your desktop or laptop.{" "}
            <Link href="https://github.com/abiddiscombe/notedeck" target="_blank">
              Learn more.
            </Link>
          </Typography>
        </main>
      </div>
    );
  }

  return children;
};
