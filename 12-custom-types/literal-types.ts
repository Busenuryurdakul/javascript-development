// Literal tip, genel string yerine yalnızca yazılan değerleri kabul eder

type Renk = "kirmizi" | "yesil" | "mavi";
type Durum = "acik" | "kapali";

function renkKodu(renk: Renk): string {
    if (renk === "kirmizi") {
        return "#ff0000";
    }

    if (renk === "yesil") {
        return "#00ff00";
    }

    return "#0000ff";
}

const durum: Durum = "acik";

console.log(renkKodu("kirmizi"));
console.log(renkKodu("mavi"));
console.log(durum);

// const yanlis: Renk = "sari";

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
