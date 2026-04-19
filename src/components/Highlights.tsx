import { assets } from "./assets";

const highlights = [
  { label: "Highlights 1", icon: assets.logoMarkDark },
  { label: "Highlights 2", icon: assets.highlightIcon1 },
  { label: "Highlights 3", icon: assets.highlightIcon1 },
];

export default function Highlights() {
  return (
    <div className="bg-white relative z-10 shadow-sm">
      <div className="max-w-[1680px] mx-auto px-[160px]">
        <div className="flex items-center justify-center gap-[88px] h-[140px]">
          {highlights.map(({ label, icon }, i) => (
            <div key={label} className="flex items-center gap-[88px]">
              <div className="flex items-center gap-5">
                <img src={icon} alt="" aria-hidden className="w-[51px] h-[51px] object-contain" />
                <span className="font-bold text-secondary text-[26px] leading-[70px]">{label}</span>
              </div>
              {i < highlights.length - 1 && <div className="w-px h-[76px] bg-secondary/20" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
