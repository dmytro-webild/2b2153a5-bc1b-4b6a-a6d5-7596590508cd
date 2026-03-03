"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { Zap, CheckCircle, Star, Rocket, TrendingUp, Target, Users, Award } from "lucide-react";

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Transform Your Business Strategy"
          description="Expert consulting services designed to drive growth, optimize operations, and unlock your organization's full potential."
          tag="Strategic Consulting"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{ variant: "aurora" }}
          leftCarouselItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/business-meeting-office_1268-21517.jpg?_wi=1",
              imageAlt: "business strategy planning consulting boardroom",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
              imageAlt: "business analysis data analytics dashboard metrics",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/group-business-workers-smiling-happy-confident-working-together-with-smile-face-using-laptop-speaking-office_839833-9703.jpg",
              imageAlt: "team collaboration meeting business professional",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/businessman-doing-ok-sign-while-holding-growth-chart_23-2148780644.jpg",
              imageAlt: "growth chart business growth success metrics",
            },
          ]}
          rightCarouselItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-girl-using-her-phone_53876-96884.jpg",
              imageAlt: "digital transformation technology innovation business",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/elegant-man-suit-showing-two-partners-paper_1262-811.jpg",
              imageAlt: "operations management workflow processes business",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/women-discussing-business-desk_23-2149332995.jpg",
              imageAlt: "executive coaching leadership mentoring professional",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/performance-skill-experience-accomplishment-concept_53876-134065.jpg",
              imageAlt: "performance optimization efficiency business improvement",
            },
          ]}
          buttons={[
            { text: "Explore Services", href: "services" },
            { text: "Schedule Consultation", href: "contact" },
          ]}
          buttonAnimation="slide-up"
          carouselPosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Our Firm"
          description={[
            "With over 15 years of industry experience, our consulting team has helped hundreds of organizations navigate complex business challenges and achieve sustainable growth.",
            "We combine deep sector expertise with innovative methodologies to deliver actionable strategies tailored to your unique business needs. Our approach focuses on tangible results, measurable outcomes, and long-term value creation.",
            "We partner with forward-thinking leaders who are committed to driving meaningful change and achieving excellence in their industries.",
          ]}
          buttons={[{ text: "Learn More", href: "#" }]}
          useInvertedBackground={false}
          showBorder={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyOne
          title="Our Consulting Approach"
          description="We deliver results through proven methodologies, expert analysis, and strategic implementation."
          tag="Methodology"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/business-scene-top-view_23-2147626514.jpg"
          imageAlt="consulting process business strategy methodology framework"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          mediaPosition="left"
          accordionItems={[
            {
              id: "1",
              title: "Discovery & Assessment",
              content:
                "We begin with comprehensive analysis of your current state, challenges, and opportunities through stakeholder interviews, market research, and operational audits.",
            },
            {
              id: "2",
              title: "Strategy Development",
              content:
                "Our experts develop customized strategies aligned with your goals, market conditions, and competitive landscape, ensuring feasibility and measurable impact.",
            },
            {
              id: "3",
              title: "Implementation & Support",
              content:
                "We guide your team through implementation with change management support, training, and ongoing monitoring to ensure successful adoption and results.",
            },
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          metrics={[
            { id: "1", icon: TrendingUp, title: "Revenue Growth", value: "+35%" },
            { id: "2", icon: Target, title: "Cost Reduction", value: "22%" },
            { id: "3", icon: Users, title: "Team Efficiency", value: "+48%" },
            { id: "4", icon: Award, title: "Client Satisfaction", value: "98%" },
          ]}
          title="Proven Impact"
          description="Our clients experience measurable improvements across key business metrics."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              imageSrc: "http://img.b2bpic.net/free-photo/confident-beautiful-young-businesswoman-looking-camera-head-shot-portrait_1163-4928.jpg?_wi=1",
              imageAlt: "professional headshot business portrait woman executive",
            },
            {
              id: "2",
              name: "James Chen",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=1",
              imageAlt: "professional headshot business portrait man executive",
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-ethnic-executive-woman-looking-camera_1098-20037.jpg?_wi=1",
              imageAlt: "professional headshot business portrait woman diverse",
            },
            {
              id: "4",
              name: "Michael Thompson",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-businessman-wearing-suit-headshot-vertical-portrait-with-team_1163-3924.jpg?_wi=1",
              imageAlt: "professional headshot business portrait man diverse",
            },
            {
              id: "5",
              name: "Lisa Anderson",
              imageSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-ready-challenges_1163-4336.jpg?_wi=1",
              imageAlt: "professional headshot business portrait woman professional",
            },
            {
              id: "6",
              name: "David Kumar",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=2",
              imageAlt: "professional headshot business portrait man professional",
            },
          ]}
          cardTitle="Over 200+ companies have transformed their business with our strategic guidance"
          cardTag="Trusted by Industry Leaders"
          cardTagIcon={Star}
          cardAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact-cta" data-section="contact-cta">
        <ContactCTA
          tag="Ready to Transform?"
          tagIcon={Rocket}
          tagAnimation="slide-up"
          title="Let's Discuss Your Strategic Priorities"
          description="Schedule a consultation with our team to explore how we can help drive measurable growth and create lasting value for your organization."
          buttons={[
            { text: "Schedule Consultation", href: "contact" },
            { text: "View Case Studies", href: "#" },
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