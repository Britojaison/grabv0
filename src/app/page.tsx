"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import MarqueeStrip from "@/components/home/MarqueeStrip";
import WhyGrabv from "@/components/home/WhyGrabv";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import RecipeTeaser from "@/components/home/RecipeTeaser";
import Testimonials from "@/components/home/Testimonials";
import CtaBanner from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <WhyGrabv />
      <HowItWorks />
      <FeaturedProducts />
      <RecipeTeaser />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
