"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      position="top-center"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          success:
            "border-green-200 bg-green-50 text-green-800 [&_svg]:!text-green-600 [&>*>svg]:!text-green-600",
          error:
            "border-red-200 bg-red-50 text-red-800 [&_svg]:!text-red-500 [&>*>svg]:!text-red-500",
          warning:
            "border-yellow-200 bg-yellow-50 text-yellow-800 [&_svg]:!text-yellow-600 [&>*>svg]:!text-yellow-600",
          info: "border-blue-200 bg-blue-50 text-blue-800 [&_svg]:!text-blue-600 [&>*>svg]:!text-blue-600",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
