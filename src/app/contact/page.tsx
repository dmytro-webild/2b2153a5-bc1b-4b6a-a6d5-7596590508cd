"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { Mail, Phone, MapPin, Rocket, TrendingUp, Target, Users } from "lucide-react";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="compact"
      sizing="largeSizeMediumTitles"
      background="aurora"
      cardStyle="gradient-radial"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Consulting Pro"
          navItems={navItems.map((item) =>
            item.id === "/" || item.id.startsWith("http")
              ? item
              : { name: item.name, id: item.id }
          )}
          button={{
            text: "Get Started",
            href: "contact",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="contact-info" data-section="contact-info">
        <TextSplitAbout
          title="Get In Touch"
          description={[
            "Ready to transform your business? Our team of experienced consultants is here to help. Whether you have questions about our services, want to discuss your specific challenges, or are ready to start a new engagement, we'd love to hear from you.",
            "Contact us using any of the methods below, and we'll get back to you within 24 hours to discuss how we can best serve your organization.",
            "Looking to join our team? Check out our careers page for current opportunities to make an impact with Consulting Pro.",
          ]}
          buttons={[{ text: "Schedule Call", href: "#" }]}
          useInvertedBackground={false}
          showBorder={false}
        />
      </div>

      <div id="contact-channels" data-section="contact-channels">
        <MetricCardThree
          metrics={[
            { id: "1", icon: Mail, title: "Email", value: "hello@consultingpro.com" },
            { id: "2", icon: Phone, title: "Phone", value: "+1 (555) 123-4567" },
            { id: "3", icon: MapPin, title: "Office", value: "New York, NY" },
            { id: "4", icon: Rocket, title: "Response Time", value: "24 Hours" },
          ]}
          title="Contact Information"
          description="Multiple ways to reach our team. Choose what works best for you."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="contact-cta" data-section="contact-cta">
        <ContactCTA
          tag="Next Steps"
          tagIcon={Rocket}
          tagAnimation="slide-up"
          title="Schedule Your Free Consultation"
          description="Take the first step toward transforming your business. Our consultants are ready to listen, understand your challenges, and recommend tailored solutions."
          buttons={[
            { text: "Book a Meeting", href: "#" },
            { text: "Send a Message", href: "#" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Consulting Pro"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}