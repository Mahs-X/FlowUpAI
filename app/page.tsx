'use client';
import React, { useEffect } from "react";
import HeroSection from "@/app/components/HeroSection";
import KeyFeatures from "@/app/components/keyFutures";
import HowItWorks from "@/app/components/HowItWorks";
import Testimonials from "@/app/components/Testimonials";
import Navbar from "@/app/components/NavBar";
import CallToAction from "@/app/components/CallToAction";
import FAQ from "@/app/components/FAQ";
import Footer from "@/app/components/Footer";
export default function LandingPage() {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
        const target = href ? document.querySelector(href) : null;
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }, []);

  return (
    <div className="bg-dark text-white">
      <Navbar />
      <HeroSection />
      <KeyFeatures />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CallToAction />
      <Footer />
    </div>
  );
}