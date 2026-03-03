"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { Star, TrendingUp, Target, Users, Award } from "lucide-react";

export default function AboutPage() {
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

      <div id="about-section" data-section="about-section">
        <TextSplitAbout
          title="Our Story & Values"
          description={[
            "Founded in 2009, Consulting Pro emerged from a vision to transform how organizations approach strategic business challenges. Our founders, each with decades of industry experience, came together to create a consulting firm that combines rigorous analytical frameworks with practical, actionable insights.",
            "Today, we are a trusted partner to over 200+ companies across diverse industries. Our team of 50+ consultants brings deep expertise in strategy, operations, technology, and change management. We pride ourselves on building long-term relationships based on trust, transparency, and demonstrated results.",
            "We believe consulting is not just about providing recommendations—it's about partnering with our clients to drive sustainable change and create lasting competitive advantage. This philosophy guides every engagement and shapes our culture.",
          ]}
          buttons={[{ text: "Work With Us", href: "contact" }]}
          useInvertedBackground={false}
          showBorder={true}
        />
      </div>

      <div id="team-impact" data-section="team-impact">
        <MetricCardThree
          metrics={[
            { id: "1", icon: TrendingUp, title: "Years in Business", value: "15+" },
            { id: "2", icon: Users, title: "Team Members", value: "50+" },
            { id: "3", icon: Target, title: "Successful Engagements", value: "200+" },
            { id: "4", icon: Award, title: "Industry Awards", value: "12+" },
          ]}
          title="About Consulting Pro"
          description="Our track record of success, industry recognition, and dedicated team of experts."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="team-testimonials" data-section="team-testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              imageSrc: "http://img.b2bpic.net/free-photo/confident-beautiful-young-businesswoman-looking-camera-head-shot-portrait_1163-4928.jpg?_wi=2",
              imageAlt: "professional headshot business portrait woman executive",
            },
            {
              id: "2",
              name: "James Chen",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=3",
              imageAlt: "professional headshot business portrait man executive",
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-ethnic-executive-woman-looking-camera_1098-20037.jpg?_wi=2",
              imageAlt: "professional headshot business portrait woman diverse",
            },
            {
              id: "4",
              name: "Michael Thompson",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-businessman-wearing-suit-headshot-vertical-portrait-with-team_1163-3924.jpg?_wi=2",
              imageAlt: "professional headshot business portrait man diverse",
            },
            {
              id: "5",
              name: "Lisa Anderson",
              imageSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-ready-challenges_1163-4336.jpg?_wi=2",
              imageAlt: "professional headshot business portrait woman professional",
            },
            {
              id: "6",
              name: "David Kumar",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=4",
              imageAlt: "professional headshot business portrait man professional",
            },
          ]}
          cardTitle="Trusted by industry leaders and forward-thinking organizations worldwide"
          cardTag="Client Testimonials"
          cardTagIcon={Star}
          cardAnimation="blur-reveal"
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