import { assets } from "./assets";

const navLinks = ["Home", "Architect", "Construction", "Who We Are", "Projects", "Contact"];

const footerCols = [
  {
    title: "Footer Title",
    links: ["Footer Link", "Footer Link", "Footer Link", "Footer Link", "Footer Link"],
  },
  {
    title: "Footer Title",
    links: ["Footer Link", "Footer Link", "Footer Link", "Footer Link", "Footer Link"],
  },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden bg-dark"
      style={{
        backgroundImage: `url(${assets.heroImage2})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-dark/80" />

      <div className="relative z-10 max-w-[1680px] mx-auto px-[248px] py-[100px]">
        {/* Logo */}
        <div className="flex flex-col items-center gap-[73px]">
          <div className="flex items-center gap-7">
            <img src={assets.logoMarkFooter} alt="Prism" className="w-[70px] h-[70px]" />
            <span className="font-bold text-white text-[28px] tracking-[5.5px] uppercase">
              Prism
            </span>
          </div>

          {/* Nav links */}
          <div className="flex flex-col items-center gap-10 w-full">
            <nav className="flex items-center gap-[58px]">
              {navLinks.map((link, i) => (
                <a
                  key={link}
                  href="#"
                  className={`text-[15px] tracking-[2px] uppercase hover:text-white transition-colors ${
                    i === 0 ? "text-white" : "text-white/80"
                  }`}
                >
                  {link}
                </a>
              ))}
            </nav>
            <div className="w-full h-px bg-white/10" />
          </div>

          {/* Footer columns */}
          <div className="grid grid-cols-4 gap-[288px] w-full">
            {footerCols.map(({ title, links }) => (
              <div key={title + Math.random()} className="flex flex-col gap-[30px]">
                <span className="text-primary text-xs tracking-[2px] uppercase">{title}</span>
                <div className="flex flex-col gap-[15px]">
                  {links.map((link, i) => (
                    <a
                      key={i}
                      href="#"
                      className="text-white/93 text-base leading-[28px] hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}

            {/* Contact column */}
            <div className="flex flex-col gap-[30px]">
              <span className="text-primary text-xs tracking-[2px] uppercase">Contact</span>
              <div className="flex flex-col gap-[5px] text-white/93 text-base leading-[28px]">
                <p>T: (07) 1252 5388</p>
                <p>E: info@ecohaven.com.au</p>
                <p>A: Gold Coast, Australia</p>
                <p>ABN: XX XXX XXX XXX</p>
              </div>
            </div>

            {/* Trust badge */}
            <div className="flex items-start">
              <img
                src={assets.certTrust}
                alt="Certificate of Trust"
                className="w-[173px] h-[148px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-[1680px] mx-auto px-[248px]">
          <div className="backdrop-blur-[8.7px] bg-white/[0.08] border border-white/[0.06] rounded-full mx-0 my-6 flex items-center justify-between px-10 py-7">
            <p className="text-white/80 text-base leading-[26px]">
              Copyright © 2025 Prism. All Rights Reserved.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {/* Facebook */}
              <a href="#" aria-label="Facebook" className="text-white/80 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                  <path d="M17 1H1v16h16V1zM12 6h-2v8h-2V6H7V4h1V3a2 2 0 012-2h2v2h-1a1 1 0 00-1 1v1h2l-.5 2z" />
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="text-white/80 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="14" height="14" rx="4" />
                  <circle cx="9" cy="9" r="3.5" />
                  <circle cx="13" cy="5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="#" aria-label="LinkedIn" className="text-white/80 hover:text-white transition-colors">
                <svg width="10" height="18" viewBox="0 0 10 18" fill="currentColor">
                  <rect width="2" height="12" y="6" />
                  <circle cx="1" cy="2" r="1.5" />
                  <path d="M4 6h2v1.5A3 3 0 0110 10v8H8v-8a1 1 0 00-1-1H6v9H4V6z" />
                </svg>
              </a>
            </div>

            {/* Powered by localsearch */}
            <div className="w-[327px] flex justify-end">
              <div className="text-white/60 text-xs">Powered by localsearch</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
