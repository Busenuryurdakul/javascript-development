import { useEffect, useState, type FormEvent } from "react";

interface Gorev {
  id: number;
  metin: string;
}

interface GorevSatiriProps {
  gorev: Gorev;
  onSil: (id: number) => void;
}

function GorevSatiri({ gorev, onSil }: GorevSatiriProps) {
  return (
    <li className="gorev">
      <span>{gorev.metin}</span>
      <button type="button" onClick={() => onSil(gorev.id)}>
        Sil
      </button>
    </li>
  );
}

export function Gun20() {
  const [metin, setMetin] = useState("");
  const [gorevler, setGorevler] = useState<Gorev[]>([]);
  const [bilgi, setBilgi] = useState("Liste boş");

  useEffect(() => {
    if (gorevler.length === 0) {
      setBilgi("Liste boş");
      return;
    }

    setBilgi(`Listede ${gorevler.length} görev var`);
  }, [gorevler]);

  function ekle(olay: FormEvent<HTMLFormElement>) {
    olay.preventDefault();
    const temiz = metin.trim();

    if (temiz === "") {
      return;
    }

    setGorevler((liste) => [...liste, { id: Date.now(), metin: temiz }]);
    setMetin("");
  }

  function sil(id: number) {
    setGorevler((liste) => liste.filter((gorev) => gorev.id !== id));
  }

  return (
    <section>
      <h2>Gün 20: Yapılacaklar</h2>
      <p>
        Üst bileşen listeyi tutar. Her satır metni ve silme fonksiyonunu props
        olarak alır. useEffect liste değişince bilgi cümlesini günceller.
      </p>
      <form className="form" onSubmit={ekle}>
        <label htmlFor="gorev">Yeni görev</label>
        <input
          id="gorev"
          value={metin}
          onChange={(olay) => setMetin(olay.target.value)}
        />
        <button type="submit">Ekle</button>
      </form>
      <p className="sonuc">{bilgi}</p>
      <ul>
        {gorevler.map((gorev) => (
          <GorevSatiri key={gorev.id} gorev={gorev} onSil={sil} />
        ))}
      </ul>
    </section>
  );
}
