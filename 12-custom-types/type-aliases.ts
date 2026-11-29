// type, var olan bir tipe veya nesne şekline yeni bir isim verir

type ID = number;
type Eposta = string;

type Kullanici = {
    id: ID;
    ad: string;
    email: Eposta;
};

const kullanici: Kullanici = {
    id: 1,
    ad: "Buse",
    email: "buse@example.com"
};

console.log(kullanici.id, kullanici.ad, kullanici.email);

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
