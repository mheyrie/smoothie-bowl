const links = ["All Recipes", "Vegan", "Gluten-Free", "Shop"];

export default function Header() {
  return (
    <nav className="absolute left-[122px] top-[63px] w-[1196px] flex items-center justify-between z-10">
      <img
        src="/images/hero/logo.svg"
        alt="Logo"
        className="w-[101px] h-[63.486px] cursor-pointer"
      />
      <ul className="flex items-center gap-[30px] font-satoshi text-[22px] text-black">
        {links.map((link) => (
          <li key={link} className="cursor-pointer hover:opacity-70">
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
}
