"use client";
import React from "react";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { Avatar } from "../components/ui/avatar";
import { Card } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

const features = [
  {
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#fbbf24"/><path d="M10 18l4 4 8-8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    title: "Effortless Uploads",
    desc: "Snap, upload, and organize your dog’s photos in seconds."
  },
  {
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#60a5fa"/><path d="M10 16h12M16 10v12" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/></svg>
    ),
    title: "Unlimited Free Storage",
    desc: "Never worry about running out of space for your memories."
  },
  {
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#f472b6"/><path d="M12 20l8-8M12 12h8v8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/></svg>
    ),
    title: "Cloud Integrations",
    desc: "Connect Google Drive & Dropbox for seamless backup."
  },
  {
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#34d399"/><path d="M16 10a6 6 0 100 12 6 6 0 000-12z" stroke="#fff" strokeWidth="2.5"/></svg>
    ),
    title: "Made for Dog Lovers",
    desc: "A joyful, playful experience designed just for you."
  }
];

const testimonials = [
  {
    name: "Jessie P.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Tgiy made it so easy to relive every silly moment with my pup! The interface is adorable and uploading is a breeze.",
    dog: "Bailey"
  },
  {
    name: "Carlos M.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "I love how colorful and fun the app feels. My dog’s memories are safe and organized, and I can share them with friends!",
    dog: "Luna"
  },
  {
    name: "Priya S.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Unlimited storage for free? Yes please! Tgiy is a must-have for every dog parent.",
    dog: "Milo"
  }
];

const faqs = [
  {
    q: "Is Tgiy really free?",
    a: "Yes! Tgiy is 100% free for all dog lovers. No hidden fees, ever."
  },
  {
    q: "Can I upload videos too?",
    a: "Photo uploads are available now, and video support is coming soon!"
  },
  {
    q: "How do integrations work?",
    a: "You can connect your Google Drive or Dropbox to automatically back up your dog’s photos."
  },
  {
    q: "Is my data private?",
    a: "Absolutely. Your memories are yours alone—we never share your data."
  }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-pink-100 to-yellow-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-700">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-12 lg:px-24">
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-full bg-yellow-300 p-2 shadow-md">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#fbbf24"/><path d="M12 20l8-8" stroke="#fff" strokeWidth="2.5"/></svg>
          </span>
          <span className="font-extrabold text-2xl text-gray-900 dark:text-white tracking-tight">tgiy</span>
        </div>
        <div className="flex gap-3">
          <Link href="/signin" className="text-blue-600 dark:text-blue-400 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded transition">Sign In</Link>
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition-all">
            <Link href="/signup" aria-label="Sign up for tgiy">Sign Up</Link>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-12 lg:px-24 py-12 md:py-20 gap-10 md:gap-20">
        <div className="flex-1 flex flex-col items-start gap-6 z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight mb-2">
            Every Memory, Every Wag
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 max-w-xl mb-4">
            Organize Your Dog’s Best Moments with Tgiy. Upload, categorize, and relive every adorable memory—completely free.
          </p>
          <Button asChild size="lg" className="bg-gradient-to-r from-pink-400 via-yellow-300 to-blue-400 hover:from-pink-500 hover:to-blue-500 text-white font-bold px-8 py-4 rounded-full shadow-xl transition-all text-lg animate-bounce-slow focus:outline-none focus:ring-4 focus:ring-blue-300">
            <Link href="/signup" aria-label="Start Organizing Now">Start Organizing Now</Link>
          </Button>
          <div className="flex items-center gap-3 mt-4">
            <img src="https://randomuser.me/api/portraits/men/11.jpg" alt="Dog owner testimonial" className="w-10 h-10 rounded-full border-2 border-pink-300 shadow-md" />
            <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="Dog owner testimonial" className="w-10 h-10 rounded-full border-2 border-yellow-300 shadow-md -ml-3" />
            <img src="https://randomuser.me/api/portraits/men/13.jpg" alt="Dog owner testimonial" className="w-10 h-10 rounded-full border-2 border-blue-300 shadow-md -ml-3" />
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-300">Loved by 10,000+ dog parents</span>
          </div>
        </div>
        {/* Hero Visual Collage */}
        <div className="flex-1 flex items-center justify-center relative min-h-[320px]">
          <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px]">
            {/* Main dog photo */}
            <img src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=facearea&w=400&q=80" alt="Happy dog" className="absolute z-20 rounded-3xl shadow-2xl w-48 h-48 md:w-64 md:h-64 object-cover left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-white dark:border-gray-900 animate-float" />
            {/* Accent dog photos */}
            <img src="https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=facearea&w=200&q=80" alt="Playful dog" className="absolute z-10 rounded-xl shadow-lg w-24 h-24 object-cover left-0 top-8 border-4 border-pink-200 dark:border-pink-400 animate-float-slow" />
            <img src="https://images.unsplash.com/photo-1518715308788-3005759c41c5?auto=format&fit=facearea&w=200&q=80" alt="Cute dog" className="absolute z-10 rounded-xl shadow-lg w-20 h-20 object-cover right-0 bottom-8 border-4 border-yellow-200 dark:border-yellow-400 animate-float-slower" />
            <img src="https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=facearea&w=200&q=80" alt="Dog with toy" className="absolute z-10 rounded-xl shadow-lg w-16 h-16 object-cover left-12 bottom-0 border-4 border-blue-200 dark:border-blue-400 animate-float" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-12 lg:px-24 py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">Why Dog Lovers Choose Tgiy</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <Card key={i} className="flex flex-col items-center gap-4 p-6 rounded-2xl shadow-lg bg-white/80 dark:bg-gray-900/80 hover:scale-105 hover:shadow-2xl transition-transform duration-300">
              <span className="mb-2">{f.icon}</span>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white text-center">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center text-sm">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="px-6 md:px-12 lg:px-24 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-r from-pink-200 via-yellow-100 to-blue-200 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-3xl shadow-xl p-8">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Join a Joyful Community</h3>
            <p className="text-gray-700 dark:text-gray-200 mb-4">Over 10,000 dog parents trust Tgiy to keep their memories safe and organized. Be part of a playful, loving community!</p>
            <div className="flex items-center gap-3">
              <img src="https://randomuser.me/api/portraits/men/21.jpg" alt="Dog owner" className="w-10 h-10 rounded-full border-2 border-blue-400 shadow-md" />
              <img src="https://randomuser.me/api/portraits/women/22.jpg" alt="Dog owner" className="w-10 h-10 rounded-full border-2 border-pink-400 shadow-md -ml-3" />
              <img src="https://randomuser.me/api/portraits/men/23.jpg" alt="Dog owner" className="w-10 h-10 rounded-full border-2 border-yellow-400 shadow-md -ml-3" />
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-300">See what our users say below!</span>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <img src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=facearea&w=200&q=80" alt="Happy dog" className="w-32 h-32 rounded-2xl shadow-lg border-4 border-white dark:border-gray-900 object-cover animate-float" />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-6 md:px-12 lg:px-24 py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">What Dog Parents Are Saying</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="flex flex-col items-center gap-4 p-6 rounded-2xl shadow-lg bg-white/90 dark:bg-gray-900/90 hover:shadow-2xl transition-shadow duration-300">
              <Avatar src={t.avatar} alt={`Photo of ${t.name}`} className="w-16 h-16 border-4 border-pink-200 dark:border-pink-400 shadow-md" />
              <p className="text-gray-700 dark:text-gray-200 text-center italic">“{t.text}”</p>
              <div className="flex flex-col items-center">
                <span className="font-semibold text-gray-900 dark:text-white">{t.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">Dog parent to <span className="font-bold">{t.dog}</span></span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 md:px-12 lg:px-24 py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">Frequently Asked Questions</h2>
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="mb-4 rounded-xl bg-white/80 dark:bg-gray-900/80 shadow-md">
                <AccordionTrigger className="font-semibold text-lg text-left text-blue-700 dark:text-blue-300 px-6 py-4">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-gray-700 dark:text-gray-200 px-6 pb-4">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 lg:px-24 py-12 md:py-20 flex flex-col items-center">
        <Card className="w-full max-w-2xl flex flex-col items-center gap-6 p-10 rounded-3xl shadow-2xl bg-gradient-to-r from-pink-200 via-yellow-100 to-blue-200 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">Ready to Organize Your Dog’s Best Moments?</h2>
          <Button asChild size="lg" className="bg-gradient-to-r from-pink-400 via-yellow-300 to-blue-400 hover:from-pink-500 hover:to-blue-500 text-white font-bold px-8 py-4 rounded-full shadow-xl transition-all text-lg animate-bounce-slow focus:outline-none focus:ring-4 focus:ring-blue-300">
            <Link href="/signup" aria-label="Start Organizing Now">Start Organizing Now</Link>
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 lg:px-24 py-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-900/70">
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-full bg-yellow-300 p-2 shadow-md">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#fbbf24"/><path d="M12 20l8-8" stroke="#fff" strokeWidth="2.5"/></svg>
          </span>
          <span className="font-extrabold text-xl text-gray-900 dark:text-white tracking-tight">tgiy</span>
        </div>
        <div className="text-gray-500 dark:text-gray-400 text-sm">© {new Date().getFullYear()} Tgiy. All rights reserved.</div>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:underline text-gray-600 dark:text-gray-300 text-sm">Privacy</Link>
          <Link href="/terms" className="hover:underline text-gray-600 dark:text-gray-300 text-sm">Terms</Link>
        </div>
      </footer>

      {/* Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-float-slow { animation: float 6s ease-in-out infinite; }
        .animate-float-slower { animation: float 8s ease-in-out infinite; }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-bounce-slow { animation: bounce-slow 2.5s infinite; }
      `}</style>
    </main>
  );
}
