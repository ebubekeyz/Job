import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stats",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div>{children}</div>;
}
