import { useState } from "react";

interface Sehir {
  ad: string;
}

interface KartProps {
  ad: string;
  yas: number;
  aktif: boolean;
  sehir: Sehir;
  onSelamla: (ad: string) => void;
  unvan?: string;
}

function Kart({
  ad,
  yas,
  aktif,
  sehir,
  onSelamla,
  unvan = "öğrenci",
}: KartProps) {
  return (
    <article className="kart">
      <h3>{ad}</h3>
      <p>{unvan}</p>
      <p>
        {yas} yaşında, {sehir.ad}
      </p>
      <p>{aktif ? "Hesap aktif" : "Hesap pasif"}</p>
      <button type="button" onClick={() => onSelamla(ad)}>
        Selamla
      </button>
    </article>
  );
}

export function Gun17() {
  const [mesaj, setMesaj] = useState("Henüz selamlama yok");

  return (
    <section>
      <h2>Gün 17: Props</h2>
      <p>
        Props, üst bileşenden alt bileşene geçen salt okunur veridir. unvan
        verilmezse varsayılan değer kullanılır.
      </p>
      <div className="satir">
        <Kart
          ad="Buse"
          yas={25}
          aktif
          sehir={{ ad: "Kayseri" }}
          onSelamla={(isim) => setMesaj(`Merhaba, ${isim}`)}
        />
        <Kart
          ad="Meryem"
          yas={22}
          aktif={false}
          sehir={{ ad: "Ankara" }}
          unvan="tasarımcı"
          onSelamla={(isim) => setMesaj(`Merhaba, ${isim}`)}
        />
      </div>
      <p className="sonuc">{mesaj}</p>
    </section>
  );
}
