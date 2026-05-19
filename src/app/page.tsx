"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reservations",
          id: "contact",
        },
      ]}
      brandName="Citrus Cluj"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "downward-rays-static",
      }}
      logoText="Citrus Cluj"
      description="Authentic flavors meet modern dining in the heart of Cluj. Experience seasonal ingredients crafted with passion."
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
        {
          text: "View Menu",
          href: "#menu",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/wine-glass_74190-1307.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Philosophy"
      description={[
        "At Citrus, we believe in the purity of ingredients. Our kitchen sources the freshest produce from Cluj's local farms to create dishes that tell a story.",
        "Every plate is a balance of textures and flavors, designed to provide a memorable dining experience for every guest.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Fresh & Seasonal",
          description: "Menu evolves with the seasons to ensure peak freshness.",
          imageSrc: "http://img.b2bpic.net/free-photo/greek-meatballs-with-tzatziki-sauce_127032-3567.jpg",
        },
        {
          title: "Handcrafted Drinks",
          description: "Artisanal cocktails curated for every meal pairing.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-people-serving-themselves-with-snacks_1262-1851.jpg",
        },
        {
          title: "Elegant Ambiance",
          description: "A sophisticated setting for all your special occasions.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-couple-date_23-2148422373.jpg",
        },
      ]}
      title="Why Choose Us"
      description="Excellence in every detail, from farm to table."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Citrus Glazed Sea Bass",
          price: "65 RON",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-small-tarts-with-green-pastry-cream-lemon-slice-plate-beige-shawl-cut-oranges-dark-table-with-free-space_140725-59361.jpg",
        },
        {
          id: "p2",
          name: "Grilled Octopus",
          price: "72 RON",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-salmon-with-lemon-sauce-greens_141793-1197.jpg",
        },
        {
          id: "p3",
          name: "Artisan Bread Basket",
          price: "22 RON",
          variant: "Starter",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-arrangement-with-pastries_23-2148289387.jpg",
        },
        {
          id: "p4",
          name: "Truffle Risotto",
          price: "58 RON",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/yellow-spaghetti-carbonara-with-white-cream-sauce-plate-table-italian-food-style_74190-13568.jpg",
        },
        {
          id: "p5",
          name: "Seasonal Garden Salad",
          price: "35 RON",
          variant: "Starter",
          imageSrc: "http://img.b2bpic.net/free-photo/mixed-vegetable-salad-with-feta-cheese-greens-olives_141793-1090.jpg",
        },
        {
          id: "p6",
          name: "Chocolate Hazelnut Tart",
          price: "28 RON",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cheesecake-with-chocolate-white-oval-plate-grey-surface-free-space_140725-62356.jpg",
        },
      ]}
      title="Signature Menu"
      description="A refined selection of our most loved culinary creations."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Maria Pop",
          handle: "@mariapop",
          testimonial: "The best dining experience in Cluj. Highly recommended!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-girl-sitting-cafe_176420-5900.jpg",
        },
        {
          id: "2",
          name: "Andrei Ionescu",
          handle: "@andreii",
          testimonial: "The sea bass was perfectly cooked. Excellent service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/laughing-woman-with-dish-menu_23-2147681115.jpg",
        },
        {
          id: "3",
          name: "Elena Vasile",
          handle: "@elena_v",
          testimonial: "Sophisticated atmosphere and delicious ingredients.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-woman-enjoying-drinks_23-2147859549.jpg",
        },
        {
          id: "4",
          name: "Ionut M.",
          handle: "@ionutm",
          testimonial: "A true gem of a restaurant in the city center.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-having-lunch-together-restaurant_58466-16804.jpg",
        },
        {
          id: "5",
          name: "Simona D.",
          handle: "@simonad",
          testimonial: "Loved the artisan cocktails and dessert selection.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-having-lunch-restaurant_23-2150491815.jpg",
        },
      ]}
      showRating={true}
      title="Guest Reviews"
      description="What our guests in Cluj are saying about us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do I need a reservation?",
          content: "Yes, we highly recommend booking in advance, especially for weekends.",
        },
        {
          id: "q2",
          title: "Do you offer vegan options?",
          content: "Absolutely! Our seasonal menu includes varied options for all dietary needs.",
        },
        {
          id: "q3",
          title: "Where are you located?",
          content: "We are located right in the city center of Cluj-Napoca.",
        },
      ]}
      title="Frequently Asked"
      description="Answers to commonly asked questions."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      text="Ready to dine with us? Contact us to book your table today."
      buttons={[
        {
          text: "Reserve Now",
          href: "tel:+40700000000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Citrus Cluj"
      columns={[
        {
          title: "Navigate",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Citrus Restaurant Cluj. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
