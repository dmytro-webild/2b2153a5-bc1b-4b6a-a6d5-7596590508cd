"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { CheckCircle, Rocket, TrendingUp, Target, Users, Award } from "lucide-react";

export default function ServicesPage() {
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

      <div id="services-detail" data-section="services-detail">
        <FeatureCardTwentyOne
          title="Strategic Business Consulting"
          description="Our comprehensive consulting services are designed to address your most pressing business challenges and unlock new opportunities for growth and operational excellence."
          tag="Core Services"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/business-meeting-office_1268-21517.jpg?_wi=2"
          imageAlt="business strategy planning consulting boardroom"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          mediaPosition="left"
          accordionItems={[
            {
              id: "1",
              title: "Strategic Planning & Analysis",
              content:
                "We help organizations develop comprehensive business strategies that align with market opportunities, competitive positioning, and long-term objectives. Our analysis includes market research, competitive benchmarking, and scenario planning.",
            },
            {
              id: "2",
              title: "Operational Excellence",
              content:
                "Optimize your business processes, reduce costs, and improve efficiency through our operational consulting services. We identify bottlenecks, streamline workflows, and implement best practices.",
            },
            {
              id: "3",
              title: "Digital Transformation",
              content:
                "Navigate the complexities of digital change with our technology consulting experts. We help you assess, plan, and execute digital initiatives that drive competitive advantage.",
            },
          ]}
        />
      </div>

      <div id="service-metrics" data-section="service-metrics">
        <MetricCardThree
          metrics={[
            { id: "1", icon: TrendingUp, title: "Average ROI", value: "280%" },
            { id: "2", icon: Target, title: "Success Rate", value: "94%" },
            { id: "3", icon: Users, title: "Industries Served", value: "15+" },
            { id: "4", icon: Award, title: "Years Experience", value: "15+" },
          ]}
          title="Service Excellence"
          description="Proven results across industries and organizational sizes with measurable outcomes."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="services-cta" data-section="services-cta">
        <ContactCTA
          tag="Ready to Get Started?"
          tagIcon={Rocket}
          tagAnimation="slide-up"
          title="Let's Explore Your Service Needs"
          description="Contact us today to discuss how our specialized consulting services can help your organization achieve its strategic objectives and drive sustainable growth."
          buttons={[
            { text: "Schedule Consultation", href: "contact" },
            { text: "Download Service Overview", href: "#" },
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