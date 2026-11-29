import { useState } from "react";
import { Gun16 } from "./day16/Intro";
import { Gun17 } from "./day17/PropsLesson";
import { Gun18 } from "./day18/StateLesson";
import { Gun19 } from "./day19/EffectLesson";
import { Gun20 } from "./day20/TodoApp";

const SAYFALAR = {
  "16": Gun16,
  "17": Gun17,
  "18": Gun18,
  "19": Gun19,
  "20": Gun20,
} as const;

type GunId = keyof typeof SAYFALAR;

const BASLIKLAR: Record<GunId, string> = {
  "16": "Bileşen",
  "17": "Props",
  "18": "useState",
  "19": "useEffect",
  "20": "Uygulama",
};

export function App() {
  const [gun, setGun] = useState<GunId>("16");
  const Sayfa = SAYFALAR[gun];

  return (
    <div className="sayfa">
      <header className="ust">
        <h1>React temelleri</h1>
        <nav className="menu" aria-label="Günler">
          {(Object.keys(SAYFALAR) as GunId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={gun === id ? "sekme secili" : "sekme"}
              aria-current={gun === id ? "page" : undefined}
              onClick={() => setGun(id)}
            >
              Gün {id}: {BASLIKLAR[id]}
            </button>
          ))}
        </nav>
      </header>
      <main>
        <Sayfa />
      </main>
    </div>
  );
}
