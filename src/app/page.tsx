"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, Calendar, MapPin, Scissors, Smile, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Team",
          id: "#team",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Book Now",
          id: "#contact",
        },
      ]}
      brandName="Easton Park Barbershop"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Easton Park Tiny Barbershop"
      description="Experience top-notch fades, comfortable vibes, and friendly conversation. Your local spot for a fresh cut in Austin."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-smiley-man-outdoors-with-copy-space_23-2148612961.jpg",
          alt: "Happy client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-fashion-look-glamor-closeup-portrait-beautiful-sexy-stylish-caucasian-young-woman-model-with-bright-modern-makeup-with-dark-red-lips-with-perfect-clean-skin_158538-9705.jpg",
          alt: "Happy client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-cute-smiling-boy-getting-haircut-against-brick-wall_613910-5763.jpg",
          alt: "Happy client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/back-view-customer-checking-his-beard_23-2148298299.jpg",
          alt: "Happy client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg",
          alt: "Satisfied client profile",
        },
      ]}
      avatarText="Loved by the Easton Park community."
      buttons={[
        {
          text: "Book Your Fade",
          href: "#contact",
        },
      ]}
      buttonAnimation="opacity"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Precision Cuts",
          icon: Scissors,
        },
        {
          type: "text-icon",
          text: "Clean Environment",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Friendly Barbers",
          icon: Smile,
        },
        {
          type: "text-icon",
          text: "Austin's Best",
          icon: MapPin,
        },
        {
          type: "text-icon",
          text: "Book Online",
          icon: Calendar,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="More Than Just a Haircut, It's an Experience"
      buttons={[
        {
          text: "Meet Jay",
          href: "#team",
        },
      ]}
      buttonAnimation="opacity"
      description="Easton Park Tiny Barbershop, led by Jay, is your go-to spot for an exceptional grooming experience. We pride ourselves on delivering perfect fades and meticulous cuts for all ages, from adults to 4-year-olds. Located conveniently in the vibrant food truck park, we offer a welcoming and clean environment where every visit feels like coming home. Enjoy great conversation and leave feeling refreshed and looking your best."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Expert Fades & Cuts",
          description: "Jay's precision and attention to detail ensure every fade and haircut is on point, leaving you looking sharp and stylish.",
          imageSrc: "http://img.b2bpic.net/free-photo/funny-worker-amusing-colleague-office-telling-joke_482257-102093.jpg",
          imageAlt: "Barber giving a precision fade",
        },
        {
          title: "Welcoming & Clean Atmosphere",
          description: "Walk into a comfortable and well-maintained space where you can relax, chat, and even catch some sports on TV.",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-armchairs-barber-shop_140725-7720.jpg",
          imageAlt: "Clean and modern barbershop interior",
        },
        {
          title: "Convenient Location",
          description: "Easily accessible within the Easton Park food truck area, making it simple to grab a treat before or after your appointment.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-couple-funfair_23-2148311275.jpg",
          imageAlt: "Food trucks in a vibrant park setting",
        },
      ]}
      title="Our Signature Services"
      description="Discover why Easton Park Tiny Barbershop is the community's choice for precision grooming and a memorable experience."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      members={[
        {
          id: "jay",
          name: "Jay",
          role: "Master Barber & Owner",
          description: "With years of experience, Jay specializes in precision fades and classic cuts, always ensuring a relaxed and enjoyable experience for every client.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-bearded-black-male-with-tattoo-cross-arms-dressed-white-shirt_613910-15917.jpg",
          imageAlt: "Portrait of Jay, the master barber",
        },
      ]}
      title="Meet Your Barber, Jay"
      description="Jay, the skilled barber behind Easton Park Tiny Barbershop, is dedicated to providing fantastic cuts and engaging conversations. With a passion for his craft and a friendly approach, Jay ensures every client leaves satisfied and feeling 10 years younger."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "classic-fade",
          badge: "Popular",
          badgeIcon: Sparkles,
          price: "$30",
          subtitle: "Sharp and clean look",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Precision Fade",
            "Hot Towel Finish",
            "Style Consultation",
          ],
        },
        {
          id: "cut-and-beard",
          badge: "Best Value",
          badgeIcon: Star,
          price: "$45",
          subtitle: "Complete transformation",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Full Haircut",
            "Beard Trim & Shape-up",
            "Razor Line-up",
          ],
        },
        {
          id: "kids-cut",
          badge: "Family",
          badgeIcon: Award,
          price: "$25",
          subtitle: "Stylish cuts for the little ones",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Kid-friendly Experience",
            "Modern Styles",
            "Quick & Efficient",
          ],
        },
      ]}
      title="Our Fair & Simple Pricing"
      description="Quality haircuts and grooming services without breaking the bank. Choose the perfect service for your style."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Andy Mullady",
          role: "Local Guide",
          testimonial: "Jay the barber is great. He does good fades on adults, and my 4 year old son digs them too. Highly recommend.",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-time-me-please_329181-17310.jpg",
          imageAlt: "Andy Mullady",
        },
        {
          id: "2",
          name: "Forrest McCoy",
          role: "Local Guide",
          testimonial: "Jay does a fantastic fade/cut. He is decently priced and so much closer than having to cross 35, and he is from Austin! Give him a visit and enjoy the conversation with a fade that will leave you feeling 10 years younger.",
          imageSrc: "http://img.b2bpic.net/free-photo/deciding-shave_1098-14121.jpg",
          imageAlt: "Forrest McCoy",
        },
        {
          id: "3",
          name: "Anthony Garibay",
          role: "Client",
          testimonial: "Little Barbershop is hands down one of those places you don’t want to gatekeep. From the moment you walk in, the vibe is welcoming and comfortable, like you’ve been coming there for years.",
          imageSrc: "http://img.b2bpic.net/free-photo/husband-wife-having-nice-date-cafe_23-2149016155.jpg",
          imageAlt: "Anthony Garibay",
        },
        {
          id: "4",
          name: "avan chav",
          role: "Local Guide",
          testimonial: "Did a great job and didn't rush, could tell he puts a lot of effort into being thorough and making sure it looks exactly as it should! Also located in a nice food truck park so you can get a treat after.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-getting-his-hair-cut-barber-shop4_23-2149186458.jpg",
          imageAlt: "avan chav",
        },
        {
          id: "5",
          name: "Otoniel Torres",
          role: "Client",
          testimonial: "This barbershop is great! I very much recommend this place. The haircut was on point, and Jay was great to hang out with! Plus the place is very clean and has several TVs to watch sports.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-hairstilyst-giving-haircut_23-2148506283.jpg",
          imageAlt: "Otoniel Torres",
        },
        {
          id: "6",
          name: "Joshua Solis",
          role: "Client",
          testimonial: "Best haircut I’ve had, highly recommend this shop. The space is clean, well-maintained, and the service is top-notch. The vibe is friendly, professional, and Jay is clearly skilled at delivering a proper fade and slick back look.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-home-getting-ready-haircut_23-2148817221.jpg",
          imageAlt: "Joshua Solis",
        },
      ]}
      title="What Our Clients Say"
      description="Hear directly from the community about their experience at Easton Park Tiny Barbershop."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Book Your Experience"
      title="Ready for a Fresh Cut?"
      description="Schedule your next appointment with Jay at Easton Park Tiny Barbershop. Easy booking through our online system ensures you get the perfect time slot."
      imageSrc="http://img.b2bpic.net/free-photo/set-razors-table_23-2147736987.jpg"
      imageAlt="Barber tools on a clean counter"
      mediaAnimation="opacity"
      mediaPosition="left"
      inputPlaceholder="Your Best Email"
      buttonText="Book Now"
      termsText="By clicking 'Book Now' you're confirming that you agree with our Terms and Conditions."
      onSubmit={(email) => console.log('Booking email submitted:', email)}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Classic Fade",
              href: "#pricing",
            },
            {
              label: "Haircut & Beard",
              href: "#pricing",
            },
            {
              label: "Kids Cut",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Team",
              href: "#team",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/flat-design-glamping-logo_23-2149367336.jpg"
      logoAlt="Easton Park Tiny Barbershop Logo"
      logoText="Easton Park Tiny Barbershop"
      copyrightText="© 2024 Easton Park Tiny Barbershop. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
