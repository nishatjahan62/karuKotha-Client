
import Link from "next/link";
import { ArrowRight, Heart, Leaf, Sparkles } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Made with Passion",
    description:
      "Every creation reflects the care, creativity, and dedication of its maker.",
  },
  {
    icon: Leaf,
    title: "Rooted in Tradition",
    description:
      "We celebrate traditional Bangladeshi crafts while embracing modern handmade art.",
  },
  {
    icon: Sparkles,
    title: "Supporting Creators",
    description:
      "We give independent creators and small businesses a place to share their work.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F8F5EF] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B4935]">
            Our Story
          </span>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#292722] sm:text-4xl lg:text-5xl">
            Every Handmade Piece Has a Story to Tell.
          </h2>

          <p className="mt-6 text-base leading-8 text-[#625D53] sm:text-lg">
            KaruKotha brings traditional Bangladeshi craftsmanship and modern
            handmade creations together in one place. We connect people who
            appreciate handmade art with talented independent creators and
            small businesses.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-2xl border border-[#E8DFD1] bg-white p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#F5EAE2] text-[#8B4935]">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#292722]">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#625D53]">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#8B4935] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#713A2B]"
          >
            Explore Our Collection
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
