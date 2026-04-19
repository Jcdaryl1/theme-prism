import { assets } from "./assets";

const partners = ["Partner 1", "Partner 2", "Partner 3", "Partner 4"];

export default function Partners() {
  return (
    <div className="bg-white shadow-[0px_4px_10px_rgba(0,0,0,0.05)] rounded-[10px] mx-[160px] -mt-[65px] relative z-20">
      <div className="flex items-center gap-[140px] px-[86px] h-[130px]">
        <span className="font-bold text-secondary text-2xl text-center whitespace-nowrap">
          Partners
        </span>
        <div className="flex items-center gap-[130px]">
          {partners.map((label) => (
            <div key={label} className="flex items-center gap-5">
              <img
                src={assets.logoMarkPartner}
                alt={label}
                className="w-[51px] h-[51px] object-contain"
              />
              <span className="font-bold text-secondary text-xl tracking-[4px] uppercase">
                Prism
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
