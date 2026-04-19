import { assets } from "./assets";

export default function CTA() {
  return (
    <section className="bg-bg-light py-[80px]">
      <div className="max-w-[1680px] mx-auto px-[160px]">
        <div className="flex items-center justify-between gap-10">
          <h2 className="font-bold text-secondary text-[48px] leading-[70px] tracking-[-2px]">
            Start Your Project Today with Confidence!
          </h2>
          <button className="flex-shrink-0 bg-primary border border-primary text-secondary text-sm tracking-[4px] uppercase px-8 py-[18px] rounded-full font-medium hover:brightness-105 transition-all">
            Button
          </button>
        </div>
      </div>
    </section>
  );
}
