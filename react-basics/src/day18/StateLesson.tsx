import { useState } from "react";

export function Gun18() {
  const [sayi, setSayi] = useState(0);
  const [ad, setAd] = useState("Buse");

  return (
    <section>
      <h2>Gün 18: useState</h2>
      <p>
        Props dışarıdan gelir ve değişmez. State bileşenin kendi verisidir.
        Güncelleme fonksiyonu bileşeni yeniden çizer.
      </p>
      <p className="sonuc">
        {ad}: {sayi}
      </p>
      <div className="satir">
        <button type="button" onClick={() => setSayi((onceki) => onceki + 1)}>
          Artır
        </button>
        <button type="button" onClick={() => setSayi((onceki) => onceki - 1)}>
          Azalt
        </button>
        <button type="button" onClick={() => setAd("Meryem")}>
          İsmi Meryem yap
        </button>
        <button type="button" onClick={() => setAd("Buse")}>
          İsmi Buse yap
        </button>
      </div>
    </section>
  );
}
