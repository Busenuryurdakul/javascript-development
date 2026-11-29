// JSX, JavaScript içinde HTML benzeri arayüz yazmayı sağlar.
// Fonksiyonel bileşen bir fonksiyondur ve JSX döndürür.
// createRoot bu ağacı id="root" olan elemana çizer.

function Selamlama() {
  const ad = "Buse";

  return (
    <p>
      Merhaba, <strong>{ad}</strong>. Bu bir fonksiyonel bileşen.
    </p>
  );
}

export function Gun16() {
  return (
    <section>
      <h2>Gün 16: İlk bileşen</h2>
      <p>
        React arayüzü doğrudan DOM ile kurmaz. Bileşen, ekranda ne
        görünmesi gerektiğini tarif eder.
      </p>
      <Selamlama />
    </section>
  );
}
