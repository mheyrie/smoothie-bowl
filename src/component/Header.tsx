const links = ["All Recipes", "Vegan", "Gluten-Free", "Shop"];

type HeaderProps = {
  accent: string; // Tailwind bg class for the CTA, follows the active fruit
  cta: string;
  compact?: boolean; // mobile: hide the link list, shorten the CTA
};

export default function Header({ accent, cta, compact }: HeaderProps) {
  return (
    <nav className="w-full flex items-center justify-between gap-4">
      <span
        className={`font-bricolage font-semibold tracking-tight text-black cursor-pointer leading-none ${
          compact ? "text-[22px]" : "text-[32px]"
        }`}
      >
        ADD LOGO
      </span>
      <div
        className={`flex items-center font-satoshi text-black ${
          compact ? "gap-3 text-[15px]" : "gap-[30px] text-[22px]"
        }`}
      >
        {!compact && (
          <ul className="flex items-center gap-[30px]">
            {links.map((link) => (
              <li key={link} className="cursor-pointer hover:opacity-70">
                {link}
              </li>
            ))}
          </ul>
        )}
        <button
          className={`${accent} rounded-full shadow-[0px_10px_20px_0px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-0.5 whitespace-nowrap ${
            compact ? "px-4 py-2" : "text-[18px] px-6 py-3"
          }`}
        >
          {compact ? "Order →" : `${cta} →`}
        </button>
      </div>
    </nav>
  );
}
