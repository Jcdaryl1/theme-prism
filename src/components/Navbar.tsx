import { assets } from "./assets";

export default function Navbar() {
  return (
    <nav className="absolute top-10 left-1/2 -translate-x-1/2 w-[calc(100%-240px)] max-w-[1679px] z-50">
      {/* Glassmorphism pill */}
      <div className="backdrop-blur-[8.7px] bg-white/[0.08] border border-white/[0.06] rounded-full h-[93px] px-10 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-5">
          <img src={assets.logoMark} alt="Prism logo mark" className="w-[51px] h-[51px]" />
          <span className="font-bold text-white text-xl tracking-[4px] uppercase">Prism</span>
        </div>

        {/* Nav links */}
        <div className="hidden lg:flex items-center gap-[60px]">
          {[
            { label: "Architect", dropdown: true },
            { label: "Construction", dropdown: true },
            { label: "Who We Are" },
            { label: "Projects" },
          ].map(({ label, dropdown }) => (
            <button
              key={label}
              className="flex items-center gap-2 text-white text-sm font-normal tracking-[4px] uppercase hover:text-primary transition-colors"
            >
              {label}
              {dropdown && (
                <svg width="9" height="5" viewBox="0 0 9 5" fill="none">
                  <path d="M1 1L4.5 4L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex items-center gap-2">
          <button className="border border-primary text-primary text-sm tracking-[4px] uppercase px-8 py-[18px] rounded-full hover:bg-primary hover:text-secondary transition-all">
            Contact
          </button>
          <button className="bg-primary text-secondary text-sm font-medium tracking-[2px] uppercase px-8 py-[18px] rounded-full flex items-center gap-2 hover:brightness-105 transition-all">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path
                d="M1 10L10 1M10 1H3M10 1V8"
                stroke="#202020"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            0404040404
          </button>
        </div>
      </div>
    </nav>
  );
}
