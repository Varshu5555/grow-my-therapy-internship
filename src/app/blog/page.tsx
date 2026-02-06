"use client";

import Image from "next/image";
import { useState } from "react";

export default function BlogPage() {
  const [email, setEmail] = useState("");

  const blogPosts = [
    {
      id: 1,
      slug: "understanding-anxiety",
      title: "Understanding Anxiety: The Mind-Body Connection",
      date: "Feb 1, 2024",
      excerpt:
        "Anxiety is more than just worry. Learn how your nervous system responds to perceived threats and what you can do about it.",
      image: "/images/blog-1.jpg",
    },
    {
      id: 2,
      slug: "emdr-therapy-healing-trauma",
      title: "EMDR Therapy: Healing Trauma Through Eye Movement",
      date: "Jan 28, 2024",
      excerpt:
        "Discover how EMDR helps process traumatic memories and why this evidence-based approach has transformed countless lives.",
      image: "/images/blog-2.jpg",
    },
    {
      id: 3,
      slug: "burnout-recovery-sustainable-habits",
      title: "Burnout Recovery: Building Sustainable Habits",
      date: "Jan 22, 2024",
      excerpt:
        "If you're feeling exhausted and overwhelmed, you're not alone. Here are practical steps to reconnect with yourself.",
      image: "/images/blog-3.jpg",
    },
    {
      id: 4,
      slug: "power-of-mindfulness-in-therapy",
      title: "The Power of Mindfulness in Therapy",
      date: "Jan 15, 2024",
      excerpt:
        "Mindfulness isn't just meditation. Explore how present-moment awareness can transform your relationship with anxiety.",
      image: "/images/blog-4.jpg",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#fafaf9] py-16 md:py-24">
        <div className="container grid items-center gap-10 md:grid-cols-[1fr_1fr] md:gap-12">
          <div className="relative aspect-3/4 w-full max-w-xs overflow-hidden rounded-t-full mx-auto md:max-w-sm md:mx-0 animate-slide-in-left">
            <Image
              src="/images/blog-header.jpg"
              alt="Blog header image"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="space-y-6 text-center md:text-left md:pl-6 animate-slide-in-right">
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl">
              The Dr. Maya
              <br />
              Therapy Blog
            </h1>
            <p className="text-sm leading-relaxed text-[#6b7280]">
              My corner of the internet where I share insights about healing,
              mental health, and living authentically. Exploring anxiety,
              trauma, burnout, and the path to wellness.
            </p>
            <p className="text-sm font-medium text-[#1f2937]">
              Glad you&apos;re here.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="bg-[#fafaf9] py-16 md:py-20">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2">
            {blogPosts.map((post, index) => (
              <article
                key={post.id}
                className="group animate-fade-in-up hover:shadow-lg transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl md:rounded-3xl mb-6">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#6b7280]">
                    {post.date}
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-[#1f2937] group-hover:text-[#2c5f6f] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#6b7280]">
                    {post.excerpt}
                  </p>
                  <a
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-sm font-medium text-[#2c5f6f] hover:text-[#1e3a42] transition-colors group-hover:gap-2 gap-1"
                  >
                    Read More →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#2c5f6f] py-16 md:py-20 text-[#fafaf9]">
        <div className="container max-w-2xl animate-fade-in-up">
          <div className="border border-[#fafaf9]/30 rounded-lg p-8 md:p-12 text-center space-y-6">
            <h2 className="font-serif text-2xl font-semibold md:text-3xl">
              Subscribe
            </h2>
            <p className="text-sm leading-relaxed opacity-90">
              Sign up with your email address to receive articles, resources,
              and updates about mental health and healing.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail("");
              }}
              className="space-y-4"
            >
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 text-[#ffffff] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#fafaf9]"
              />
              <button
                type="submit"
                className="w-full bg-[#fafaf9] text-[#2c5f6f] px-6 py-3 font-medium uppercase tracking-[0.2em] text-xs rounded-sm hover:bg-[#e8f1f5] transition-colors duration-300"
              >
                Sign Up
              </button>
            </form>
            <p className="text-xs opacity-75">We respect your privacy.</p>
          </div>
        </div>
      </section>
    </>
  );
}
