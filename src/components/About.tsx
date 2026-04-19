import { assets } from "./assets";

const stats = [
  { value: "20+", label: "Award Winning" },
  { value: "8k+", label: "Happy Clients" },
  { value: "10Y+", label: "Building Experience" },
];

export default function About() {
  return (
    <section className="bg-dark relative overflow-hidden">
      <div className="max-w-[1920px] mx-auto flex min-h-[973px]">
        {/* Left — image column */}
        <div className="relative w-1/2 flex-shrink-0">
          <img
            src={assets.galleryImage1}
            alt="Builder at work"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-dark/30" />
        </div>

        {/* Right — content */}
        <div className="w-1/2 flex items-center px-[100px] py-[120px]">
          <div className="flex flex-col gap-[50px] max-w-[600px]">
            {/* Eyebrow */}
            <div className="flex flex-col gap-[30px]">
              <div className="flex items-center gap-4">
                <span className="text-primary text-sm tracking-[4px] uppercase">
                  Eyebrow Headline
                </span>
                <div className="w-8 h-px bg-primary" />
              </div>
              <h2 className="font-bold text-white text-[60px] leading-[70px] tracking-[-2px]">
                Your Trusted Local Builder
              </h2>
            </div>

            {/* Body */}
            <p className="text-white/80 text-lg leading-[28px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-12">
              {stats.map(({ value, label }, i) => (
                <div key={label} className="flex items-center gap-12">
                  <div className="flex flex-col items-center gap-6">
                    <span className="font-bold text-primary text-[54px] tracking-[-1.6px] uppercase leading-none">
                      {value}
                    </span>
                    <span className="text-white/80 text-[18px]">{label}</span>
                  </div>
                  {i < stats.length - 1 && <div className="w-px h-[76px] bg-white/20" />}
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="self-start bg-primary border border-primary text-secondary text-sm tracking-[4px] uppercase px-8 py-[18px] rounded-full font-medium hover:brightness-105 transition-all">
              Button
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
