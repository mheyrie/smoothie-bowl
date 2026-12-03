import { useCallback, useEffect, useState } from "react";
import Header from "./Header";

type FruitId = "banana" | "strawberry" | "kiwi" | "blueberry";

type Fruit = {
  id: FruitId;
  name: string;
  bg: string; // page background (Primary* token)
  circle: string; // big backdrop circle (Secondary* token)
  bar: string; // active underline colour
  tagline: string;
  notes: string[];
  bowl: string;
  angle: number; // wheel rotation that brings this bowl into the hero slot
  slot: { left: number; top: number; width: number; height: number }; // bowl position on the wheel
  decor: { src: string; left: number; top: number; width: number };
};

// Wheel geometry from the Figma frame (1440 × 1024).
const WHEEL_W = 1945;
const WHEEL_H = 1847;
const WHEEL_CENTER = { x: 1364, y: 1091 };

const fruits: Fruit[] = [
  {
    id: "banana",
    tagline: "Creamy, golden & naturally sweet",
    notes: ["Potassium", "Energy", "Creamy"],
    name: "Banana",
    bg: "bg-PrimaryY",
    circle: "bg-SecondaryY",
    bar: "bg-[#cab449]",
    bowl: "/images/hero/bowl-banana.png",
    angle: -33.36,
    slot: { left: 673, top: 0, width: 600, height: 594 },
    decor: { src: "/images/hero/decor-banana.png", left: 302, top: 760, width: 464 },
  },
  {
    id: "strawberry",
    tagline: "Bright, berry-kissed & bursting",
    notes: ["Vitamin C", "Antioxidants", "Fresh"],
    name: "Strawberry",
    bg: "bg-PrimaryP",
    circle: "bg-SecondaryP",
    bar: "bg-[#bf676b]",
    bowl: "/images/hero/bowl-strawberry.png",
    angle: -124.79,
    slot: { left: 1345, top: 656, width: 600, height: 602 },
    decor: { src: "/images/hero/decor-strawberry.png", left: 570, top: 740, width: 300 },
  },
  {
    id: "kiwi",
    tagline: "Zesty, green & full of zing",
    notes: ["Fibre", "Vitamin K", "Tangy"],
    name: "Kiwi",
    bg: "bg-PrimaryG",
    circle: "bg-SecondaryG",
    bar: "bg-[#4a7107]",
    bowl: "/images/hero/bowl-kiwi.png",
    angle: -214.48, // ≡ 145.52°
    slot: { left: 672, top: 1208, width: 600, height: 595 },
    decor: { src: "/images/hero/decor-kiwi.png", left: 452, top: 780, width: 340 },
  },
  {
    id: "blueberry",
    tagline: "Deep, purple & brain-boosting",
    notes: ["Antioxidants", "Low GI", "Rich"],
    name: "Blueberry",
    bg: "bg-PrimaryDp",
    circle: "bg-SecondaryDp",
    bar: "bg-[#ffc1e6]",
    bowl: "/images/hero/bowl-blueberry.png",
    angle: 59.27,
    slot: { left: 0, top: 659, width: 600, height: 593 },
    decor: { src: "/images/hero/decor-blueberry.png", left: 512, top: 790, width: 350 },
  },
];

// Pick the equivalent angle closest to the current one so the wheel takes the short way round.
function nearestAngle(current: number, target: number) {
  const diff = ((((target - current) % 360) + 540) % 360) - 180;
  return current + diff;
}

const MOBILE_BREAKPOINT = 768;

function useViewport() {
  const read = () => ({ w: window.innerWidth, h: window.innerHeight });
  const [vp, setVp] = useState(read);
  useEffect(() => {
    const onResize = () => setVp(read());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return vp;
}

type SceneProps = { active: Fruit; rotation: number; offsetX?: number; offsetY?: number };

// Rotating wheel (backdrop circle + bowls) and the floating loose fruit, in 1440 × 1024 design coordinates.
function Scene({ active, rotation, offsetX = 0, offsetY = 0 }: SceneProps) {
  return (
    <>
      <div
        className="absolute transition-transform duration-1000 ease-in-out"
        style={{
          width: WHEEL_W,
          height: WHEEL_H,
          left: WHEEL_CENTER.x - WHEEL_W / 2 - offsetX,
          top: WHEEL_CENTER.y - WHEEL_H / 2 - offsetY,
          transform: `rotate(${rotation}deg)`,
        }}
      >
        <div
          className={`${active.circle} absolute rounded-full transition-colors duration-700`}
          style={{ width: 1344.81, height: 1344.81, left: "15.45%", top: "13.17%" }}
        />
        {fruits.map((fruit) => (
          <img
            key={fruit.id}
            src={fruit.bowl}
            alt={`${fruit.name} smoothie bowl`}
            className="absolute object-cover pointer-events-none"
            style={fruit.slot}
          />
        ))}
      </div>

      {fruits.map((fruit) => (
        <img
          key={fruit.id}
          src={fruit.decor.src}
          alt=""
          aria-hidden
          className={`absolute pointer-events-none transition-opacity duration-700 ${
            fruit.id === active.id ? "opacity-100 animate-float" : "opacity-0"
          }`}
          style={{
            left: fruit.decor.left - offsetX,
            top: fruit.decor.top - offsetY,
            width: fruit.decor.width,
          }}
        />
      ))}
    </>
  );
}

type PickerProps = {
  active: Fruit;
  onSelect: (fruit: Fruit) => void;
  onHover: (hovering: boolean) => void;
  size: number;
  gap: number;
};

function BowlPicker({ active, onSelect, onHover, size, gap }: PickerProps) {
  const activeIndex = fruits.findIndex((f) => f.id === active.id);
  return (
    <div
      className="relative inline-flex pb-[22px]"
      style={{ gap }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      {fruits.map((fruit) => (
        <button
          key={fruit.id}
          onClick={() => onSelect(fruit)}
          aria-label={fruit.name}
          aria-pressed={fruit.id === active.id}
          className="rounded-full shadow-[0px_10px_20px_0px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-110 shrink-0"
          style={{ width: size, height: size }}
        >
          <img src={fruit.bowl} alt="" className="w-full h-full object-cover" />
        </button>
      ))}
      <div
        className={`${active.bar} absolute bottom-0 h-[5px] transition-all duration-500`}
        style={{ width: size * 1.156, left: activeIndex * (size + gap) - size * 0.078 }}
      />
    </div>
  );
}

function Label({ active, index, compact }: { active: Fruit; index: number; compact?: boolean }) {
  return (
    <div
      key={active.id}
      className={`flex flex-wrap items-center gap-2 md:gap-3 font-satoshi text-black animate-rise ${
        compact ? "text-[14px]" : "text-[18px]"
      }`}
    >
      <span className={`${active.circle} px-4 py-1 rounded-full font-medium`}>
        0{index + 1} | {active.name}
      </span>
      <span className="opacity-70">{active.tagline}</span>
      {active.notes.map((note) => (
        <span
          key={note}
          className={`px-3 py-1 rounded-full border border-black/20 text-black/70 ${
            compact ? "text-[12px]" : "text-[15px]"
          }`}
        >
          {note}
        </span>
      ))}
    </div>
  );
}

function Credit({ className = "" }: { className?: string }) {
  return (
    <p className={`font-satoshi text-black/60 ${className}`}>
      Design by <span className="font-medium text-black">Mheyrie</span> © {new Date().getFullYear()}
    </p>
  );
}

export default function FruitDisplay() {
  const [active, setActive] = useState<Fruit>(fruits[0]);
  const [rotation, setRotation] = useState(fruits[0].angle);
  const [paused, setPaused] = useState(false);
  const { w, h } = useViewport();
  const isMobile = w < MOBILE_BREAKPOINT;
  const activeIndex = fruits.findIndex((f) => f.id === active.id);

  const select = useCallback((fruit: Fruit) => {
    setActive((current) => {
      if (fruit.id === current.id) return current;
      setRotation((r) => nearestAngle(r, fruit.angle));
      return fruit;
    });
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => select(fruits[(activeIndex + dir + fruits.length) % fruits.length]),
    [activeIndex, select]
  );

  // Auto-rotate every 5s unless the user is hovering the controls.
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => step(1), 5000);
    return () => window.clearTimeout(t);
  }, [paused, step]);

  // Arrow keys move between bowls.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  // Swipe left/right on touch screens.
  const [touchX, setTouchX] = useState<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => setTouchX(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    setTouchX(null);
  };

  const header = (
    <Header accent={active.circle} cta={`Order ${active.name} Bowl`} compact={isMobile} />
  );

  if (isMobile) {
    // Window onto the design: x 300–1440, y 220–1024 (bowl + loose fruit), scaled to screen width.
    const crop = { x: 300, y: 220, w: 1140, h: 804 };
    const sceneScale = w / crop.w;
    return (
      <div
        className={`${active.bg} min-h-screen flex flex-col overflow-x-hidden transition-colors duration-700`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="px-5 pt-6">{header}</div>

        <main className="px-5 pt-8 flex flex-col gap-5">
          <Label active={active} index={activeIndex} compact />
          <h1
            className="font-bricolage font-semibold text-[42px] leading-[1.1] text-black"
            style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
          >
            Sip Your Way to Bliss Taste
          </h1>
          <p className="font-satoshi text-[17px] leading-[1.5] text-black">
            We're dedicated to bringing you deliciously fresh smoothies, made with love, care, and
            the finest ingredients.
          </p>
          <div>
            <BowlPicker
              active={active}
              onSelect={select}
              onHover={setPaused}
              size={Math.min(64, (w - 40 - 3 * 16) / 4)}
              gap={16}
            />
          </div>
        </main>

        <div
          className="relative overflow-hidden mt-6"
          style={{ width: w, height: crop.h * sceneScale }}
        >
          <div
            className="absolute left-0 top-0 origin-top-left"
            style={{ width: crop.w, height: crop.h, transform: `scale(${sceneScale})` }}
          >
            <Scene active={active} rotation={rotation} offsetX={crop.x} offsetY={crop.y} />
          </div>
        </div>

        <footer className={`${active.circle} transition-colors duration-700 py-4 text-center`}>
          <Credit className="text-[14px]" />
        </footer>
      </div>
    );
  }

  const scale = Math.min(w / 1440, h / 1024);

  return (
    <div
      className={`${active.bg} w-screen h-screen overflow-hidden flex justify-center transition-colors duration-700`}
    >
      <div
        className="relative w-[1440px] h-[1024px] shrink-0 origin-top"
        style={{ transform: `scale(${scale})` }}
      >
        <Scene active={active} rotation={rotation} />

        <div className="absolute left-[122px] top-[63px] w-[1196px] z-10">{header}</div>

        <div className="absolute left-[122px] top-[230px]">
          <Label active={active} index={activeIndex} />
        </div>

        <div className="absolute left-[122px] top-[299px] text-black">
          <h1
            className="font-bricolage font-semibold text-[80px] leading-[1.12]"
            style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
          >
            Sip Your Way to
            <br />
            Bliss Taste
          </h1>
          <p className="font-satoshi text-[26px] leading-[1.5] w-[608px] mt-[14px]">
            We're dedicated to bringing you deliciously fresh smoothies, made with love, care, and
            the finest ingredients.
          </p>
        </div>

        <div className="absolute left-[122px] top-[651px]">
          <BowlPicker active={active} onSelect={select} onHover={setPaused} size={92.59} gap={30} />
        </div>

        <Credit className="absolute right-[122px] bottom-[36px] text-[16px] z-10" />
      </div>
    </div>
  );
}
