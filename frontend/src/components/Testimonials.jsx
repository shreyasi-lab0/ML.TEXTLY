import React from "react";
import { Star } from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1620668233692-c83e9563f337?crop=entropy&cs=srgb&fm=jpg&w=160&q=80",
  "https://images.unsplash.com/photo-1762291629616-3e2c044c79a0?crop=entropy&cs=srgb&fm=jpg&w=160&q=80",
  "https://images.unsplash.com/photo-1764545973653-94c40d993495?crop=entropy&cs=srgb&fm=jpg&w=160&q=80",
];

const REVIEWS = [
  {
    quote:
      "Synapse replaced two hours of pre-meeting reading every morning. I cancelled three other tools the week we adopted it.",
    name: "Mira Castellan",
    role: "Head of Research, Veritas Capital",
    avatar: AVATARS[0],
  },
  {
    quote:
      "The takeaways mode is criminally good. It’s the only AI summarizer that respects the original tone instead of flattening it.",
    name: "Devon Aoki",
    role: "Senior Counsel, Halberd Legal",
    avatar: AVATARS[1],
  },
  {
    quote:
      "We piped 40,000 articles through Synapse in a week and our editors said the briefs were sharper than the human ones.",
    name: "Priya Raman",
    role: "Editor-in-Chief, Inkwell Daily",
    avatar: AVATARS[2],
  },
];

const Testimonials = () => {
  return (
    <section
      id="reviews"
      data-testid="testimonials-section"
      className="relative px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto py-24 sm:py-32"
    >
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-[#FFB800] font-medium">
          // Reviews
        </span>
        <h2 className="font-display mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Loved by the people who read for a living.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {REVIEWS.map((r, idx) => (
          <figure
            key={r.name}
            data-testid={`testimonial-${idx}`}
            className="glass rounded-2xl p-7 flex flex-col"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-[#FFB800] text-[#FFB800]"
                />
              ))}
            </div>
            <blockquote className="text-zinc-300 leading-relaxed text-[15px] flex-1">
              “{r.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-white/5">
              <img
                src={r.avatar}
                alt={r.name}
                className="w-10 h-10 rounded-full object-cover border border-white/10"
              />
              <div>
                <div className="text-sm font-semibold text-white">{r.name}</div>
                <div className="text-xs text-zinc-500">{r.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
