import { assets } from "./assets";

const reviews = [
  {
    name: "Author Name A",
    rating: 4.7,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "2 months ago",
  },
  {
    name: "Author Name B",
    rating: 5,
    text: "Exceptional craftsmanship and attention to detail. The team delivered our renovation on time and within budget.",
    date: "3 months ago",
  },
  {
    name: "Author Name C",
    rating: 4.5,
    text: "Professional service from start to finish. Highly recommend Prism for any construction or renovation project.",
    date: "1 month ago",
  },
  {
    name: "Author Name D",
    rating: 5,
    text: "Fantastic experience working with the Prism team. They transformed our space beyond expectations.",
    date: "5 months ago",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <img
          key={i}
          src={assets.starFull}
          alt="star"
          className="w-4 h-4"
          style={{ opacity: i < Math.round(rating) ? 1 : 0.3 }}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-[120px] bg-white">
      <div className="max-w-[1680px] mx-auto px-[160px]">
        {/* Header */}
        <div className="flex items-end justify-between mb-[60px]">
          <div className="flex flex-col gap-[30px]">
            <div className="flex items-center gap-4">
              <span className="text-dark text-sm tracking-[4px] uppercase">Eyebrow Headline</span>
              <div className="w-8 h-px bg-dark" />
            </div>
            <h2 className="font-bold text-secondary text-[60px] leading-[70px] tracking-[-2px]">
              What our clients say
            </h2>
          </div>
          <button className="bg-primary border border-primary text-secondary text-sm tracking-[4px] uppercase px-8 py-[18px] rounded-full font-medium hover:brightness-105 transition-all whitespace-nowrap self-end">
            Review us on Google
          </button>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-4 gap-6">
          {reviews.map(({ name, rating, text, date }) => (
            <div
              key={name}
              className="bg-white border border-gray-100 rounded-2xl p-8 flex flex-col gap-4 shadow-[0px_4px_20px_rgba(0,0,0,0.06)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-dark">
                  {name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-secondary text-sm">{name}</p>
                  <p className="text-body text-xs">{date}</p>
                </div>
              </div>
              <StarRating rating={rating} />
              <p className="text-body text-sm leading-[22px]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
