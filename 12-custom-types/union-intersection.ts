// Union (|): değer bu tiplerden biri olabilir
// Intersection (&): değer bütün tiplerin özelliklerini birden taşımalıdır

type Kimlik = string | number;

function kimlikYaz(kimlik: Kimlik): void {
    console.log(kimlik);
}

kimlikYaz(42);
kimlikYaz("abc-42");

type AdBilgisi = {
    ad: string;
};

type Iletisim = {
    email: string;
};

type Kayit = AdBilgisi & Iletisim;

const kayit: Kayit = {
    ad: "Buse",
    email: "buse@example.com"
};

console.log(kayit.ad, kayit.email);

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
