import { assets } from "./assets";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden min-h-[761px] flex items-center">
      {/* Background image with overlay */}
      <img
        src={assets.galleryImage2}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-[1680px] mx-auto px-[160px] w-full">
        {/* White card */}
        <div className="bg-white rounded-[20px] max-w-[1055px] mx-auto p-[60px] flex items-center gap-16">
          {/* Left text */}
          <div className="flex flex-col gap-[50px] flex-1">
            <div className="flex flex-col gap-[30px]">
              <div className="flex items-center gap-4">
                <span className="text-dark text-sm tracking-[4px] uppercase">Eyebrow Headline</span>
                <div className="w-8 h-px bg-dark" />
              </div>
              <h2 className="font-bold text-secondary text-[60px] leading-[70px] tracking-[-2px]">
                Where Quality Meets Craftsmanship
              </h2>
            </div>
            <p className="text-body text-lg leading-[28px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip.
            </p>
            <button className="self-start bg-primary border border-primary text-secondary text-sm tracking-[4px] uppercase px-8 py-[18px] rounded-full font-medium hover:brightness-105 transition-all">
              Button
            </button>
          </div>

          {/* Right image */}
          <div className="hidden xl:block w-[340px] flex-shrink-0">
            <img
              src={assets.galleryImage3}
              alt="Quality craftsmanship"
              className="w-full aspect-[4/5] object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
