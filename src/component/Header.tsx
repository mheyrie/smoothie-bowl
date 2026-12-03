const links = ["All Recipes", "Vegan", "Gluten-Free", "Shop"];

type HeaderProps = {
  accent: string; // Tailwind bg class for the CTA, follows the active fruit
  cta: string;
};

export default function Header({ accent, cta }: HeaderProps) {
  return (
    <nav className="absolute left-[122px] top-[63px] w-[1196px] flex items-center justify-between z-10">
      <img
        src="/images/hero/logo.svg"
        alt="Logo"
        className="w-[101px] h-[63.486px] cursor-pointer"
      />
      <div className="flex items-center gap-[30px] font-satoshi text-[22px] text-black">
        <ul className="flex items-center gap-[30px]">
          {links.map((link) => (
            <li key={link} className="cursor-pointer hover:opacity-70">
              {link}
            </li>
          ))}
        </ul>
        <button
          className={`${accent} text-[18px] px-6 py-3 rounded-full shadow-[0px_10px_20px_0px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-0.5`}
        >
          {cta} →
        </button>
      </div>
    </nav>
  );
}
