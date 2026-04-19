import { assets } from "./assets";

export default function QuoteForm() {
  return (
    <section className="relative overflow-hidden min-h-[861px] flex items-center">
      {/* Background image */}
      <img
        src={assets.interiorRoom}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-[1680px] mx-auto px-[160px] w-full flex justify-end">
        {/* White card form */}
        <div className="bg-white rounded-[20px] p-10 w-[414px] flex flex-col gap-10 shadow-2xl">
          <h3 className="font-bold text-secondary text-[32px] leading-[36px]">Get a free quote</h3>

          <div className="flex flex-col gap-5">
            {["Name", "Phone", "Services"].map((field) => (
              <div key={field} className="flex flex-col gap-2.5">
                <label className="text-body text-base leading-[28px]">{field}</label>
                <input
                  type="text"
                  className="bg-bg-light h-[46px] rounded-[7.7px] w-full px-4 outline-none focus:ring-2 focus:ring-primary transition-all"
                  aria-label={field}
                />
              </div>
            ))}

            <button className="mt-2 bg-primary border border-primary text-secondary text-sm tracking-[4px] uppercase px-8 py-[18px] rounded-full font-medium hover:brightness-105 transition-all self-start">
              Button
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
