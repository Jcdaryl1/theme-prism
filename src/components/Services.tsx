import { assets } from "./assets";

const modules = [
  {
    number: "01",
    title: "Module 1",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.",
  },
  {
    number: "02",
    title: "Module 2",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.",
  },
  {
    number: "03",
    title: "Module 3",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.",
  },
];

export default function Services() {
  return (
    <section className="bg-bg-light py-[120px]">
      <div className="max-w-[1680px] mx-auto px-[160px]">
        {/* Section header */}
        <div className="flex flex-col items-center gap-[30px] mb-[80px]">
          <div className="flex items-center gap-4">
            <span className="text-dark text-sm tracking-[4px] uppercase">Eyebrow Headline</span>
            <div className="w-8 h-px bg-dark" />
          </div>
          <h2 className="font-bold text-secondary text-[60px] leading-[70px] tracking-[-2px] text-center">
            Turning Plans into Reality
          </h2>
        </div>

        {/* Module cards */}
        <div className="grid grid-cols-3 gap-8">
          {modules.map(({ title, description }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-10 flex flex-col items-center gap-10 shadow-[0px_4px_40px_rgba(0,0,0,0.06)] hover:shadow-[0px_8px_60px_rgba(0,0,0,0.1)] transition-shadow"
            >
              {/* Card top decoration */}
              <div className="w-full aspect-[448/431] rounded-xl overflow-hidden">
                <img
                  src={assets.moduleCard}
                  alt=""
                  aria-hidden
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col items-center gap-[30px] text-center">
                <h3 className="font-bold text-secondary text-[32px] leading-[42px]">{title}</h3>
                <p className="text-body text-lg leading-[28px]">{description}</p>
                {/* Arrow icon */}
                <img src={assets.moduleIcon} alt="" aria-hidden className="w-[45px] h-[45px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
