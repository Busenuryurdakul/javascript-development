// Bir arayüz başka bir arayüzü genişletince onun özelliklerini de taşır

interface Kisi {
    ad: string;
    yas: number;
}

interface Calisan extends Kisi {
    departman: string;
}

const calisan: Calisan = {
    ad: "Buse",
    yas: 25,
    departman: "Yazılım"
};

console.log(calisan.ad);
console.log(calisan.yas);
console.log(calisan.departman);

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
