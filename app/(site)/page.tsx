import type { Metadata } from "next";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    url: "/",
    images: ["/static/images/mainPreview.jpg"],
  },
};

export default function Home() {
  return null;
}
