import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Star,
} from "lucide-react";
import * as motion from "motion/react-client";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F0]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F47B20]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#C9362B]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4D8C8] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C9362B] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
            A little happiness in every slice
          </span>

          <h1 className="mt-7 max-w-xl text-5xl font-black leading-[1.08] tracking-tight text-[#29221F] sm:text-6xl lg:text-7xl">
            Good food.
            <br />
            Great <span className="text-[#C9362B]">mood.</span>
            <br />
            Better pizza.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#786961] md:text-lg">
            Discover your favorite local restaurants and enjoy delicious,
            freshly prepared pizzas. Your next favorite slice is just a click
            away.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/menu"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#C9362B] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-red-900/15 transition hover:-translate-y-1 hover:bg-[#AC2D24]"
            >
              Explore Menu
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/restaurants"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8D8CB] bg-white px-7 py-4 text-sm font-bold text-[#40332D] transition hover:border-[#C9362B] hover:text-[#C9362B]"
            >
              Find Restaurants
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Small highlights */}
          <div className="mt-11 flex flex-wrap gap-7 border-t border-[#EDE0D5] pt-7">
            <div>
              <p className="text-2xl font-black text-[#29221F]">Fresh</p>
              <p className="mt-1 text-xs font-medium text-[#8B7B72]">
                Made to order
              </p>
            </div>

            <div>
              <p className="text-2xl font-black text-[#29221F]">Local</p>
              <p className="mt-1 text-xs font-medium text-[#8B7B72]">
                Great restaurants
              </p>
            </div>

            <div>
              <p className="text-2xl font-black text-[#29221F]">Easy</p>
              <p className="mt-1 text-xs font-medium text-[#8B7B72]">
                Simple ordering
              </p>
            </div>
          </div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-4 rounded-[3rem] bg-[#F47B20]/10 blur-2xl" />

          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[2.5rem] bg-[#F5E5D7] shadow-2xl shadow-[#4B2A1D]/15">
            <Image
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=90"
              alt="Freshly baked pizza topped with cheese and vegetables"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  Made with love
                </p>
                <h2 className="mt-1 text-2xl font-black">The perfect slice</h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                <ArrowUpRight size={23} />
              </div>
            </div>
          </div>

          {/* Floating rating card */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-5 top-10 flex items-center gap-3 rounded-2xl border border-white/70 bg-white p-4 shadow-xl sm:-left-10"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0D9] text-[#F47B20]">
              <Star size={21} fill="currentColor" />
            </span>

            <div>
              <p className="text-sm font-black text-[#302620]">Top rated</p>
              <p className="text-xs text-[#89786F]">Loved by pizza fans</p>
            </div>
          </motion.div>

          {/* Floating delivery card */}
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-2xl border border-white/70 bg-white p-4 shadow-xl sm:-right-7"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#3A9958]">
              <Clock3 size={21} />
            </span>

            <div>
              <p className="text-sm font-black text-[#302620]">
                Easy ordering
              </p>
              <p className="text-xs text-[#89786F]">
                Delivery or takeaway
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}