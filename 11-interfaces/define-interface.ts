// interface, nesnenin şeklini sözleşmeye bağlar
// Eksik veya yanlış tip derlemede hata verir

interface Kullanici {
    id: number;
    ad: string;
    email: string;
}

const kullanici: Kullanici = {
    id: 1,
    ad: "Buse",
    email: "buse@example.com"
};

function selamla(kisi: Kullanici): string {
    return `${kisi.ad} <${kisi.email}>`;
}

console.log(selamla(kullanici));

// const eksik: Kullanici = { id: 2, ad: "Ali" };

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
