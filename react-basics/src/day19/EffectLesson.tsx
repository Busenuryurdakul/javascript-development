import { useEffect, useState } from "react";

function Zamanlayici() {
  const [saniye, setSaniye] = useState(0);

  useEffect(() => {
    const kimlik = window.setInterval(() => {
      setSaniye((onceki) => onceki + 1);
    }, 1000);

    return () => {
      window.clearInterval(kimlik);
    };
  }, []);

  return <p className="sonuc">Açık kalma süresi: {saniye} sn</p>;
}

export function Gun19() {
  const [adet, setAdet] = useState(0);
  const [gunluk, setGunluk] = useState<string[]>([]);
  const [zamanlayiciAcik, setZamanlayiciAcik] = useState(false);

  useEffect(() => {
    setGunluk((onceki) => [...onceki, "Yüklendi: bu etki bir kez çalıştı"]);
  }, []);

  useEffect(() => {
    setGunluk((onceki) => [...onceki, `Güncellendi: adet ${adet}`]);
  }, [adet]);

  return (
    <section>
      <h2>Gün 19: useEffect</h2>
      <p>
        Boş bağımlılık listesi yüklenince bir kez çalışır. adet listede olduğu
        için o etki de ilk yüklemede ve her değişimde çalışır. Dönüş fonksiyonu
        zamanlayıcıyı kaldırır.
      </p>
      <div className="satir">
        <button type="button" onClick={() => setAdet((onceki) => onceki + 1)}>
          Adedi artır
        </button>
        <button
          type="button"
          onClick={() => setZamanlayiciAcik((acik) => !acik)}
        >
          {zamanlayiciAcik ? "Zamanlayıcıyı kaldır" : "Zamanlayıcıyı aç"}
        </button>
      </div>
      {zamanlayiciAcik ? <Zamanlayici /> : <p>Zamanlayıcı ekranda değil.</p>}
      <ul>
        {gunluk.map((satir, indeks) => (
          <li key={`${indeks}-${satir}`}>{satir}</li>
        ))}
      </ul>
    </section>
  );
}
