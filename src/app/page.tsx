"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [expandedQual, setExpandedQual] = useState<string | null>(null);

  const faqContent: Record<string, string> = {
    "Do you offer telehealth sessions?":
      "Yes, I offer secure telehealth sessions for California residents. Telehealth can be just as effective as in-person therapy and provides flexibility for your schedule.",
    "How long does therapy typically take?":
      "The duration of therapy varies based on your specific needs and goals. Some people benefit from short-term focused work (8-16 sessions), while others prefer ongoing support. We'll discuss your timeline and expectations in our first session.",
    "What is your experience with trauma and EMDR?":
      "I am trained in EMDR (Eye Movement Desensitization and Reprocessing), an evidence-based treatment for trauma. I use EMDR alongside other trauma-informed approaches to help you process difficult experiences safely.",
  };

  const qualContent: Record<string, string> = {
    "Clinical Training":
      "I hold a Doctor of Psychology (PsyD) degree from an APA-accredited program with specialized training in anxiety disorders, trauma, and evidence-based psychotherapy. My clinical training emphasized cognitive-behavioral approaches and body-oriented therapies.",
    "Specialized Certifications":
      "I am certified in EMDR (Eye Movement Desensitization and Reprocessing) and have completed advanced training in somatic experiencing and mindfulness-based interventions. These credentials ensure I stay current with the most effective therapeutic techniques.",
    "Approach &amp; Philosophy":
      "I believe in meeting you where you are and tailoring treatment to your unique needs. My approach integrates cognitive-behavioral therapy (CBT), EMDR, mindfulness, and somatic techniques to address both the mind and body's role in anxiety and trauma.",
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#fafaf9] py-16 md:py-20">
        <div className="container grid items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-12">
          <div className="relative aspect-3/4 w-full max-w-xs overflow-hidden rounded-t-full mx-auto md:max-w-sm md:mx-0 animate-slide-in-left">
            <Image
              src="/images/Header_image.jpg"
              alt="Person in peaceful contemplation and mindfulness"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="space-y-6 text-center md:text-left md:pl-6 animate-slide-in-right">
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl">
              Anxiety &amp; Trauma Therapy
              <br />
              in Santa Monica, CA
            </h1>
            <p className="text-xs uppercase tracking-[0.2em] text-[#6b7280] md:text-sm">
              Clinical Psychologist | In-Person &amp; Telehealth
            </p>
            <a
              className="inline-flex items-center justify-center border border-[#1e3a42] px-4 py-2 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#1e3a42] hover:text-[#fafaf9] hover:scale-105"
              href="#contact"
            >
              Schedule Free Consultation →
            </a>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-[#e8f1f5] py-16 md:py-20">
        <div className="container grid gap-10 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-12">
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="font-serif text-xl font-semibold md:text-2xl lg:text-3xl">
              Therapy for High-Achieving Professionals Who Feel Overwhelmed
            </h2>
            <p className="text-sm leading-relaxed text-[#6b7280]">
              You&apos;re accomplished, thoughtful, and self-aware. On the
              outside, you appear to have it all together. But internally,
              you&apos;re struggling with constant worry, physical tension,
              racing thoughts, or the feeling that you&apos;re always bracing
              for something to go wrong. If this resonates, you&apos;re not
              alone.
            </p>
            <p className="text-sm leading-relaxed text-[#6b7280]">
              Many high-achieving professionals—entrepreneurs, creatives, and
              ambitious individuals—find themselves stuck in patterns of
              anxiety, perfectionism, or burnout. Therapy provides a space to
              slow down, understand what&apos;s driving your stress, and develop
              more sustainable ways of living and working.
            </p>
            <a
              className="inline-flex items-center justify-center border border-[#1e3a42] px-4 py-2 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#1e3a42] hover:text-[#fafaf9] hover:scale-105"
              href="#about"
            >
              Learn About My Approach →
            </a>
          </div>
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl md:rounded-3xl animate-scale-in">
            <Image
              src="/images/burnout-4.jpg"
              alt="Therapy office interior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="bg-[#fafaf9] py-16 md:py-20">
        <div className="container space-y-10">
          <h2 className="text-center font-serif text-xl font-semibold md:text-2xl lg:text-3xl animate-fade-in-up">
            Evidence-Based Therapy for Anxiety, Trauma &amp; Burnout
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="flex flex-col border border-[#cbd5d8] bg-[#f5f9fa] p-6 animate-fade-in-up hover:shadow-lg transition-shadow duration-300">
              <div className="mb-6 space-y-3">
                <p className="text-sm font-semibold">
                  Anxiety &amp; Panic Treatment
                </p>
                <p className="text-sm leading-relaxed text-[#6b7280]">
                  Using CBT, mindfulness-based practices, and body-oriented
                  techniques to help you understand and manage anxiety at its
                  roots. Learn practical tools to calm your nervous system and
                  regain a sense of control.
                </p>
              </div>
              <div className="relative mt-auto aspect-square w-full overflow-hidden rounded-full">
                <Image
                  src="/images/edwin-mijares-Mj7gk2qvdLk-unsplash.jpg"
                  alt="Specialty image"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </article>

            <article
              className="flex flex-col border border-[#cbd5d8] bg-[#f5f9fa] p-6 animate-fade-in-up hover:shadow-lg transition-shadow duration-300"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="mb-6 space-y-3">
                <p className="text-sm font-semibold">Trauma-Focused Therapy</p>
                <p className="text-sm leading-relaxed text-[#6b7280]">
                  Specialized work with both single-incident and complex trauma,
                  utilizing EMDR and evidence-based methods. I prioritize safety
                  and pacing, helping you process past experiences at a
                  sustainable pace.
                </p>
              </div>
              <div className="relative mt-auto aspect-square w-full overflow-hidden rounded-full">
                <Image
                  src="/images/ika-ika-Z08MudCULdo-unsplash.jpg"
                  alt="Specialty image"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </article>

            <article
              className="flex flex-col border border-[#cbd5d8] bg-[#f5f9fa] p-6 sm:col-span-2 lg:col-span-1 animate-fade-in-up hover:shadow-lg transition-shadow duration-300"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="mb-6 space-y-3">
                <p className="text-sm font-semibold">
                  Professional Burnout &amp; Perfectionism
                </p>
                <p className="text-sm leading-relaxed text-[#6b7280]">
                  If you&apos;re an entrepreneur, creative, or high-performer
                  feeling disconnected from yourself, therapy can help you
                  reconnect, set boundaries, and develop sustainable ways of
                  working and living.
                </p>
              </div>
              <div className="relative mt-auto aspect-square w-full overflow-hidden rounded-full">
                <Image
                  src="/images/jimmy-kovacic-u-aPKY8KGXQ-unsplash.jpg"
                  alt="Specialty image"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="bg-[#e8f1f5] py-16 md:py-20">
        <div className="container grid gap-10 md:grid-cols-[1fr_1fr] md:gap-12">
          <div className="relative aspect-3/4 w-full overflow-hidden rounded-sm animate-scale-in">
            <Image
              src="/images/hannah-busing-RvF2R_qMpRk-unsplash.jpg"
              alt="Therapeutic support"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="bg-[#cfe4ec] p-8 md:p-12 animate-fade-in-up">
            <h2 className="font-serif text-xl font-semibold leading-snug md:text-2xl lg:text-3xl">
              You Can Feel Better.
              <br />
              Here&apos;s How.
            </h2>
            <p className="mt-6 text-sm text-[#6b7280]">
              If you&apos;re experiencing any of these, therapy can help:
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#6b7280]">
              <li>
                • Persistent anxiety, panic attacks, or worry that won&apos;t
                turn off
              </li>
              <li>
                • Difficulty sleeping, physical tension, or feeling &quot;on
                guard&quot;
              </li>
              <li>
                • Lingering effects of past trauma or difficult experiences
              </li>
              <li>• Burnout, perfectionism, or disconnection from yourself</li>
            </ul>
            <p className="mt-6 text-sm text-[#6b7280]">
              Together, we&apos;ll work at a pace that feels safe, combining
              practical tools with depth-oriented work to help you feel more
              regulated, resilient, and connected to yourself.
            </p>
            <a
              className="mt-8 inline-flex items-center justify-center border border-[#1e3a42] px-6 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#1e3a42] hover:text-[#fafaf9] hover:scale-105"
              href="#contact"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[#fafaf9] py-16 md:py-20">
        <div className="container grid items-center gap-10 md:grid-cols-[1fr_1fr] md:gap-12">
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="font-serif text-xl font-semibold leading-snug md:text-2xl lg:text-3xl">
              About Dr. Maya Reynolds, PsyD
            </h2>
            <p className="text-sm leading-relaxed text-[#6b7280]">
              I&apos;m a licensed clinical psychologist based in Santa Monica,
              bringing years of experience working with adults navigating
              anxiety, trauma, and the pressures of high-achievement. My
              approach is warm, collaborative, and grounded in evidence-based
              practices.
            </p>
            <p className="text-sm leading-relaxed text-[#6b7280]">
              I integrate cognitive-behavioral therapy (CBT), EMDR,
              mindfulness-based practices, and body-oriented techniques to
              address both the emotional and physiological sides of what
              you&apos;re experiencing. Sessions are structured to feel
              supportive while leaving space for reflection and deeper
              understanding.
            </p>
            <a
              className="inline-flex items-center justify-center border border-[#1e3a42] px-6 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#1e3a42] hover:text-[#fafaf9] hover:scale-105"
              href="#contact"
            >
              Get Started Today
            </a>
          </div>
          <div className="flex flex-row justify-center animate-float">
            <div className="relative aspect-square w-64 overflow-hidden rounded-full md:w-80">
              <Image
                src="/images/Dr. Maya Reynolds.png"
                alt="Therapist portrait"
                fill
                className="object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Office Section */}
      <section className="bg-[#e8f1f5] py-16 md:py-20">
        <div className="container space-y-10">
          <div className="text-center animate-fade-in-up">
            <h2 className="font-serif text-xl font-semibold md:text-2xl lg:text-3xl mb-4">
              A Calm Space for Healing
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#6b7280]">
              My Santa Monica office is designed to be a sanctuary—a quiet,
              private space where you can feel truly safe and at ease. Natural
              light, thoughtful décor, and a comfortable, uncluttered
              environment create the conditions for meaningful therapeutic work.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl md:rounded-3xl animate-slide-in-left hover:shadow-lg transition-shadow duration-300">
              <Image
                src="/images/office1.jpeg"
                alt="Therapy office - welcoming waiting area"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl md:rounded-3xl animate-slide-in-right hover:shadow-lg transition-shadow duration-300">
              <Image
                src="/images/office2.jpeg"
                alt="Therapy office - peaceful counseling space"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div
              className="text-center space-y-3 animate-fade-in-up hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: "0.1s" }}
            >
              <h3 className="font-semibold text-[#1f2937]">Location</h3>
              <p className="text-sm text-[#6b7280]">
                123 Street 45 W
                <br />
                Santa Monica, CA 90401
              </p>
            </div>
            <div
              className="text-center space-y-3 animate-fade-in-up hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: "0.2s" }}
            >
              <h3 className="font-semibold text-[#1f2937]">Session Types</h3>
              <p className="text-sm text-[#6b7280]">
                In-Person Sessions
                <br />
                &amp; Secure Telehealth
              </p>
            </div>
            <div
              className="text-center space-y-3 animate-fade-in-up hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: "0.3s" }}
            >
              <h3 className="font-semibold text-[#1f2937]">Service Area</h3>
              <p className="text-sm text-[#6b7280]">
                Santa Monica
                <br />
                &amp; California Residents
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="bg-[#fafaf9] py-16 md:py-20">
        <div className="container grid gap-10 md:grid-cols-[1fr_1fr] md:gap-12">
          <div className="relative aspect-5/8 w-56 mx-auto overflow-hidden rounded-4xl md:w-64 animate-scale-in">
            <Image
              src="/images/FAQ-2.png"
              alt="Office detail"
              fill
              className="object-cover object-[60%_20%] scale-110 hover:scale-[1.15] transition-transform duration-500"
            />
          </div>
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="font-serif text-xl font-semibold leading-snug md:text-2xl lg:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 text-sm">
              {Object.keys(faqContent).map((question) => (
                <div key={question} className="border-b border-[#cbd5d8]">
                  <button
                    onClick={() =>
                      setExpandedFAQ(expandedFAQ === question ? null : question)
                    }
                    className="w-full flex items-center justify-between py-4 text-left hover:text-[#2c5f6f] hover:bg-[#f5f9fa] px-2 rounded transition-all duration-300"
                  >
                    <p className="font-medium">{question}</p>
                    <span
                      className={`text-xl transition-transform duration-300 ${
                        expandedFAQ === question ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {expandedFAQ === question && (
                    <div className="pb-4 px-2 text-[#6b7280] leading-relaxed animate-expand-down origin-top">
                      {faqContent[question]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Background Section */}
      <section className="bg-[#e8f1f5] py-16 md:py-20">
        <div className="container space-y-8">
          <h2 className="text-center font-serif text-xl font-semibold leading-snug md:text-2xl lg:text-3xl animate-fade-in-up">
            Clinical Qualifications
          </h2>
          <div className="max-w-3xl mx-auto border-t border-[#cbd5d8] animate-fade-in-up">
            {Object.keys(qualContent).map((item) => (
              <div key={item} className="border-b border-[#cbd5d8]">
                <button
                  onClick={() =>
                    setExpandedQual(expandedQual === item ? null : item)
                  }
                  className="w-full flex items-center justify-between py-4 text-sm text-left hover:text-[#2c5f6f] transition-all duration-300 hover:bg-[#f5f9fa] px-2 rounded"
                >
                  <p className="font-medium">{item}</p>
                  <span
                    className={`text-xl transition-transform duration-300 ${
                      expandedQual === item ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {expandedQual === item && (
                  <div className="pb-4 px-2 text-[#6b7280] leading-relaxed text-sm animate-expand-down origin-top">
                    {qualContent[item]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="bg-[#2c5f6f] py-16 text-center text-[#fafaf9] md:py-20"
      >
        <div className="container space-y-6 animate-fade-in-up">
          <h2 className="font-serif text-xl font-semibold leading-snug md:text-2xl lg:text-3xl">
            Ready to Start Feeling Better?
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed px-4">
            Whether you&apos;re struggling with anxiety, processing past
            experiences, or feeling burned out, therapy can help you develop
            resilience and reconnect with yourself. I offer both in-person
            sessions at my Santa Monica office and secure telehealth for
            California residents.
          </p>
          <a
            className="inline-flex items-center justify-center border border-[#fafaf9] bg-transparent px-6 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#fafaf9] hover:text-[#2c5f6f] hover:scale-105"
            href="#"
          >
            Schedule a Free Consultation
          </a>
        </div>
      </section>
    </>
  );
}
