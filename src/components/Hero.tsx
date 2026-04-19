import { assets } from "./assets";
import Navbar from "./Navbar";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[1024px] overflow-hidden bg-black">
      {/* Background images */}
      <img
        src={assets.heroImage1}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <Navbar />

      {/* Hero content */}
      <div className="relative z-10 flex items-center h-full">
        <div className="max-w-[1680px] mx-auto px-[160px] w-full flex items-center justify-between gap-16">
          {/* Left copy */}
          <div className="flex flex-col gap-[50px] max-w-[622px]">
            {/* Eyebrow */}
            <div className="flex flex-col gap-[30px]">
              <div className="flex items-center gap-4">
                <span className="text-primary text-sm font-normal tracking-[4px] uppercase">
                  Eyebrow Headline
                </span>
                <div className="w-8 h-px bg-primary" />
              </div>
              <h1 className="font-bold text-white text-[98px] leading-[108px] tracking-[-2px]">
                Builder in Tweed Heads
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-white font-light text-2xl leading-[34px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore.
            </p>

            {/* Rating */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="font-bold text-white text-[33px]">4.5</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={assets.starFull} alt="star" className="w-6 h-6" />
                  ))}
                </div>
              </div>
              <p className="text-white/50 text-[17px]">32+ Google Reviews</p>
            </div>

            {/* CTA */}
            <button className="self-start bg-primary border border-primary text-secondary text-sm tracking-[4px] uppercase px-8 py-[18px] rounded-full font-medium hover:brightness-105 transition-all">
              Button
            </button>
          </div>

          {/* Right — worker image */}
          <div className="relative hidden xl:block flex-shrink-0">
            <img
              src={assets.tilerWorker}
              alt="Builder at work"
              className="w-[620px] h-[700px] object-cover rounded-2xl"
            />
            {/* Circular badge */}
            <img
              src={assets.ctaCircle}
              alt=""
              aria-hidden
              className="absolute -bottom-8 -left-16 w-[204px] h-[204px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
