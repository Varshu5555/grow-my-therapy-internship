import { notFound } from "next/navigation";

const blogPosts = [
  {
    slug: "understanding-anxiety",
    title: "Understanding Anxiety: The Mind-Body Connection",
    date: "Mar 11, 2024",
    paragraphs: [
      "It all begins with an idea. Maybe you want to name the feeling that keeps showing up in your body, or make sense of why your mind won’t slow down. Whatever it is, anxiety has a way of making everyday life feel heavier than it needs to be.",
      "Anxiety is a full-body experience. Your heart races, your breathing shifts, and your thoughts move quickly through worst-case scenarios. These reactions are your nervous system’s attempt to protect you, even when no real danger is present.",
      "When we start to notice how anxiety shows up — physically, emotionally, and mentally — we can begin to create space for change. Small shifts in breathing, grounding, and self-compassion can soften the intensity and help you reconnect with your body.",
      "Be gentle with yourself as you learn. Healing doesn’t have to be perfect to be powerful. You can move at your own pace and still make meaningful progress.",
    ],
    next: {
      slug: "emdr-therapy-healing-trauma",
      title: "Blog Post Two",
    },
  },
  {
    slug: "emdr-therapy-healing-trauma",
    title: "EMDR Therapy: Healing Trauma Through Eye Movement",
    date: "Mar 18, 2024",
    paragraphs: [
      "Trauma can feel like a memory that never fully leaves. EMDR is a gentle, structured approach that helps the brain reprocess what feels stuck so you can move forward with more ease.",
      "During EMDR, bilateral stimulation (often eye movements) supports the brain’s natural healing system. This can reduce the emotional charge of painful memories and open new perspectives.",
      "You don’t have to relive every detail to heal. EMDR focuses on safety and pacing, honoring the parts of you that have been working so hard to keep you protected.",
      "With the right support, you can experience relief, clarity, and renewed trust in your own resilience.",
    ],
    prev: {
      slug: "understanding-anxiety",
      title: "Blog Post One",
    },
    next: {
      slug: "burnout-recovery-sustainable-habits",
      title: "Blog Post Three",
    },
  },
  {
    slug: "burnout-recovery-sustainable-habits",
    title: "Burnout Recovery: Building Sustainable Habits",
    date: "Mar 25, 2024",
    paragraphs: [
      "Burnout isn’t just exhaustion. It’s a signal that your system has been in overdrive for too long without enough care or recovery.",
      "Healing from burnout starts with small, consistent shifts. Rest becomes a priority. Boundaries become a form of protection. Gentle routines bring your nervous system back to steady ground.",
      "Sustainable change is built in moments that feel manageable — a walk, a pause, a meal without multitasking. Those small choices add up.",
      "You deserve a life that feels spacious, not just successful. Recovery is possible, one step at a time.",
    ],
    prev: {
      slug: "emdr-therapy-healing-trauma",
      title: "Blog Post Two",
    },
    next: {
      slug: "power-of-mindfulness-in-therapy",
      title: "Blog Post Four",
    },
  },
  {
    slug: "power-of-mindfulness-in-therapy",
    title: "The Power of Mindfulness in Therapy",
    date: "Apr 1, 2024",
    paragraphs: [
      "Mindfulness is the practice of coming home to the present moment. It helps you notice what’s happening inside and around you without judgment.",
      "In therapy, mindfulness can help you slow down, recognize patterns, and respond with intention instead of reacting from old habits.",
      "You don’t need long meditations to benefit. Even a few mindful breaths can lower stress, improve clarity, and create a sense of grounding.",
      "With practice, mindfulness becomes a gentle anchor — one that supports healing, resilience, and self-trust.",
    ],
    prev: {
      slug: "burnout-recovery-sustainable-habits",
      title: "Blog Post Three",
    },
  },
];

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <section className="bg-[#e7e1d7] py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mt-6 max-w-2xl text-center">
          <div className="space-y-4 animate-fade-in-up">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#7a6f64]">
              {post.date}
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#2f4f36] md:text-5xl">
              {post.title}
            </h1>
          </div>
          <div className="mt-8 space-y-6 text-sm leading-7 text-[#5d564f] animate-fade-in-up">
            {post.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between text-[#2f4f36] text-lg font-medium md:text-xl animate-fade-in-up">
          {post.prev ? (
            <a
              href={`/blog/${post.prev.slug}`}
              className="flex items-center gap-3 hover:text-[#1e3a42] transition-colors"
            >
              <span className="text-2xl">‹</span>
              <span>{post.prev.title}</span>
            </a>
          ) : (
            <div className="opacity-40 flex items-center gap-3">
              <span className="text-2xl">‹</span>
              <span>Blog Post One</span>
            </div>
          )}
          {post.next ? (
            <a
              href={`/blog/${post.next.slug}`}
              className="flex items-center gap-3 hover:text-[#1e3a42] transition-colors"
            >
              <span>{post.next.title}</span>
              <span className="text-2xl">›</span>
            </a>
          ) : (
            <div className="opacity-40 flex items-center gap-3">
              <span>Blog Post Four</span>
              <span className="text-2xl">›</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
