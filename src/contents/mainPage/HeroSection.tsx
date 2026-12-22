"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const { scrollY } = useScroll();

  // Books: move upward and grow slightly
  const booksY = useTransform(scrollY, [0, 600], [0, -50]);
  const booksScale = useTransform(scrollY, [0, 600], [1, 0.9]);

  // Heading: move upward and fade out
  const headingY = useTransform(scrollY, [0, 350], [0, -45]);
  const headingOpacity = useTransform(scrollY, [0, 350], [1, 0]);

  // Description: fade out
  const descriptionY = useTransform(scrollY, [0, 250], [0, -20]);
  const descriptionOpacity = useTransform(scrollY, [0, 250], [1, 0]);

  // Button: move downward and fade out
  const buttonY = useTransform(scrollY, [0, 300], [0, -35]);
  const buttonOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const blur = useTransform(scrollY, [0, 600], [0, 5], { clamp: true });

  const heroFilter = useTransform(blur, (value) => `blur(${value}px)`);

  return (
    <motion.section
      style={{ filter: heroFilter }}
      className="sticky top-0 isolate z-0 flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-main-background"
    >
      {/* Texture */}
      <div className="absolute inset-0 -z-10 bg-[url('/paper-texture.webp')] bg-cover bg-center opacity-75" />

      {/* Gradient */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-main-background from-10% to-transparent to-150%" />

      {/* Content */}
      <div className="flex translate-y-6 flex-col items-center gap-6 px-6 text-center lg:w-215">
        <motion.div
          style={{
            y: booksY,
            scale: booksScale,
          }}
          className="w-64 md:w-full"
        >
          <Image
            width={287}
            height={268}
            alt="Book showcase"
            src="/main-page-books-mobile.png"
            className="h-auto w-64 md:hidden md:w-80"
            priority
          />
          <Image
            width={1037}
            height={314}
            alt="Book showcase"
            src="/main-page-books-desktop.png"
            className="hidden h-auto w-64 md:block md:w-full"
            priority
          />
        </motion.div>

        <motion.h1
          style={{
            y: headingY,
            opacity: headingOpacity,
          }}
          className="mb-4 font-heading text-4xl font-semibold tracking-wide text-heading md:text-5xl lg:text-[55px]"
        >
          Read Something Wonderful
        </motion.h1>

        <motion.p
          style={{
            y: descriptionY,
            opacity: descriptionOpacity,
          }}
          className="mb-4 font-sans text-[15px] tracking-wide text-normal-text sm:w-125"
        >
          Find your next adventure, explore hidden gems, or get a little help
          choosing.
        </motion.p>

        <motion.div
          style={{
            y: buttonY,
            opacity: buttonOpacity,
          }}
        >
          <Button size="lg">
            Find me a book
            <Image
              alt="ai-search"
              src="/icons/ai-book-search.svg"
              width={25}
              height={25}
              className="brightness-0 invert"
            />
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
