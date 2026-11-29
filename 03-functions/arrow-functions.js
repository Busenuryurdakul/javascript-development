// 1. Arrow function - Kısa sözdizimi

const topla = (a, b) => {
    return a + b;
};

console.log(topla(2, 3));

// Tek ifadede gövde süslü parantez ve return istemez

const carp = (a, b) => a * b;

console.log(carp(4, 5));

// Tek parametrede parantez de isteğe bağlıdır

const kare = (n) => n * n;

console.log(kare(6));

// Parametre yoksa boş parantez gerekir

const selam = () => "Merhaba";

console.log(selam());

// 2. this farkı
// Normal fonksiyon, çağrıldığı yere göre this alır
// Ok fonksiyonu, yazıldığı kapsamın this değerini kullanır

const profil = {
    ad: "Buse",
    sehirler: ["Kayseri", "Ankara"],
    normalMetod: function () {
        return this.ad;
    },
    okMetod: () => {
        return this;
    },
    sehirleriYaz: function () {
        this.sehirler.forEach((sehir) => {
            console.log(this.ad, "-", sehir);
        });
    }
};

console.log(profil.normalMetod());
console.log("Ok metodu profil nesnesine mi bağlı?", profil.okMetod() === profil);

profil.sehirleriYaz();
