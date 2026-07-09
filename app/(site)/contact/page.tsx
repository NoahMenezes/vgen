import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Vgen—newly launched studio in Goa. WhatsApp or support@vgen.studio for web, AI automation, and content projects.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-black">
      {/* Same ContactSection component as homepage */}
      <ContactSection />
    </div>
  );
}
