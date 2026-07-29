import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Access Required - WebDocs",
};

export default function AccessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
