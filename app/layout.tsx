import type { Metadata } from "next";
import { GeistSans, GeistMono } from "geist/font";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { PrototypeBanner, PrototypeNotice } from "@/components/layout/prototype";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ProtoMeet · Where prototypes meet potential backers", template: "%s · ProtoMeet" },
  description:
    "ProtoMeet: where prototypes meet potential backers. Hackathon builders list projects with checkable data; investors, mentors and incubators find them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="flex min-h-[100dvh] flex-col font-sans">
        <SmoothScroll />
        <PrototypeBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <PrototypeNotice />
      </body>
    </html>
  );
}
