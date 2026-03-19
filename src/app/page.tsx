"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactText from '@/components/sections/contact/ContactText';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { Clock, Heart, Zap, Droplet, Shield, Droplets, Sparkles, Sun, Award, TrendingUp, Star } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="medium"
      background="noise"
      cardStyle="gradient-mesh"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="GlowRoutine"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Routine Guide", id: "routine" },
            { name: "Products", id: "products" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Discover Your Perfect Skincare Routine"
          description="Transform your skin with a personalized skincare ritual designed for your unique needs. Learn the essentials of morning and evening routines that deliver visible results."
          tag="Skincare Science"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Start Your Routine", href: "#routine" },
            { text: "View Products", href: "#products" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/full-shot-woman-practicing-selfcare_23-2150396219.jpg"
          imageAlt="Woman enjoying skincare routine"
          showDimOverlay={false}
          showBlur={true}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Why Skincare Routines Matter"
          metrics={[
            { icon: Clock, label: "Daily Commitment", value: "10 mins" },
            { icon: Heart, label: "Skin Health Boost", value: "90%" },
            { icon: Zap, label: "Visible Results", value: "30 days" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTen
          title="The Essential Three-Step Routine"
          description="Master the fundamentals of skincare with our science-backed approach. Cleanse, hydrate, and protect for radiant, healthy skin."
          tag="Proven Results"
          tagIcon={Shield}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Learn More", href: "#products" }
          ]}
          buttonAnimation="slide-up"
          features={[
            {
              id: "cleanse",              title: "Cleanse",              description: "Remove impurities and makeup with a gentle cleanser suited to your skin type.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/woman-spa-center_23-2148099210.jpg",                imageAlt: "Gentle facial cleanser"
              },
              items: [
                { icon: Droplet, text: "Removes makeup and oil" },
                { icon: Shield, text: "Gentle on sensitive skin" }
              ],
              reverse: false
            },
            {
              id: "hydrate",              title: "Hydrate",              description: "Replenish moisture with serums and moisturizers to maintain skin barrier integrity.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/modern-beauty-products-different-recipients-composition_23-2148761432.jpg",                imageAlt: "Hydrating moisturizer"
              },
              items: [
                { icon: Droplets, text: "Locks in moisture" },
                { icon: Sparkles, text: "Brightens complexion" }
              ],
              reverse: true
            },
            {
              id: "protect",              title: "Protect",              description: "Shield your skin from environmental stressors and UV damage daily.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-her-skincare-routine_52683-112224.jpg",                imageAlt: "Protective sunscreen"
              },
              items: [
                { icon: Sun, text: "Daily SPF protection" },
                { icon: Shield, text: "Prevents damage" }
              ],
              reverse: false
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Our Signature Products"
          description="Premium skincare essentials formulated with natural ingredients to support your daily routine."
          tag="Best Sellers"
          tagIcon={Award}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Shop All Products", href: "#" }
          ]}
          buttonAnimation="slide-up"
          products={[
            {
              id: "cleanser",              name: "Gentle Purifying Cleanser",              price: "$34.00",              variant: "150ml",              imageSrc: "http://img.b2bpic.net/free-photo/product-branding-packaging_23-2150965823.jpg",              imageAlt: "Purifying Cleanser"
            },
            {
              id: "serum",              name: "Brightening Vitamin C Serum",              price: "$52.00",              variant: "30ml",              imageSrc: "http://img.b2bpic.net/free-photo/serum-bottle-with-yellow-background_23-2149249556.jpg",              imageAlt: "Vitamin C Serum"
            },
            {
              id: "moisturizer",              name: "Nourishing Hydration Cream",              price: "$48.00",              variant: "50ml",              imageSrc: "http://img.b2bpic.net/free-photo/beauty_23-2148164214.jpg",              imageAlt: "Hydration Cream"
            },
            {
              id: "sunscreen",              name: "Daily Defense Sunscreen SPF 50",              price: "$40.00",              variant: "50ml",              imageSrc: "http://img.b2bpic.net/free-photo/beach-skincare-product-still-life_23-2150167940.jpg",              imageAlt: "SPF 50 Sunscreen"
            }
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="Loved by Our Community"
          description="See how real people have transformed their skin with our skincare routines."
          tag="Customer Reviews"
          tagIcon={Heart}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Join Our Community", href: "#" }
          ]}
          buttonAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              handle: "@sarahglow",              testimonial: "This routine completely transformed my skin within weeks. My complexion is clearer and more radiant than ever before!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/pretty-beauty-life-customer-walk-day_1303-3372.jpg",              imageAlt: "Sarah Johnson",              icon: Star
            },
            {
              id: "2",              name: "Emma Davis",              handle: "@emmaskincare",              testimonial: "Finally found a routine that works for my sensitive skin. No irritation, just beautiful results. Highly recommend!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-graceful-confident-brunette-posing_651396-486.jpg",              imageAlt: "Emma Davis",              icon: Star
            },
            {
              id: "3",              name: "Jessica Martinez",              handle: "@jessicabeauty",              testimonial: "The science-backed approach really works. I love how each step has a purpose. My skin has never looked better.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/business-woman-posing-street_23-2148213514.jpg",              imageAlt: "Jessica Martinez",              icon: Star
            },
            {
              id: "4",              name: "Rachel Lee",              handle: "@rachelglow",              testimonial: "Worth every penny. The products are gentle, effective, and the routine is easy to follow. I'm a loyal customer for life!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/blond-business-woman-standing-with-crossed-arms_23-2148095775.jpg",              imageAlt: "Rachel Lee",              icon: Star
            }
          ]}
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="By The Numbers"
          description="Discover the impact of consistent skincare on real customers."
          tag="Research Backed"
          tagIcon={TrendingUp}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Read Our Study", href: "#" }
          ]}
          buttonAnimation="slide-up"
          metrics={[
            { id: "satisfaction", value: "98%", description: "Customer Satisfaction Rate" },
            { id: "results", value: "4.8/5", description: "Average Product Rating" },
            { id: "improvement", value: "87%", description: "See Results in 30 Days" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about building your perfect skincare routine."
          buttons={[
            { text: "Contact Support", href: "#" }
          ]}
          buttonAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "What skin type is this routine for?",              content: "Our routine is designed for all skin types, from oily and acne-prone to dry and sensitive. Each product can be customized based on your specific needs and preferences."
            },
            {
              id: "2",              title: "How long does the routine take?",              content: "The complete routine takes approximately 10 minutes in the morning and evening. You can customize the time based on which products you use."
            },
            {
              id: "3",              title: "Can I use these products with other brands?",              content: "Yes, our products are designed to work well with other skincare brands. However, we recommend using our complete routine for optimal results."
            },
            {
              id: "4",              title: "When will I see results?",              content: "Most customers see visible improvements in 2-4 weeks of consistent use. For best results, follow the routine daily and be patient with your skin's natural cycle."
            },
            {
              id: "5",              title: "Are the products cruelty-free?",              content: "Yes, all our products are cruelty-free and made with natural, high-quality ingredients. We are committed to ethical and sustainable skincare."
            },
            {
              id: "6",              title: "Do you offer refunds?",              content: "We offer a 60-day money-back guarantee if you're not completely satisfied with your purchase. Your satisfaction is our priority."
            }
          ]}
          faqsAnimation="slide-up"
          textPosition="left"
          useInvertedBackground={false}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to start your skincare journey? Get in touch with our beauty experts today and discover your personalized routine."
          animationType="entrance-slide"
          buttons={[
            { text: "Contact Us", href: "#" },
            { text: "Schedule Consultation", href: "#" }
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Product",              items: [
                { label: "Cleansers", href: "#" },
                { label: "Serums", href: "#" },
                { label: "Moisturizers", href: "#" },
                { label: "Sun Care", href: "#" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Contact", href: "#" },
                { label: "FAQ", href: "#faq" },
                { label: "Returns", href: "#" },
                { label: "Shipping Info", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" }
              ]
            }
          ]}
          bottomLeftText="© 2024 GlowRoutine. All rights reserved."
          bottomRightText="Crafted with care for your skin."
        />
      </div>
    </ThemeProvider>
  );
}