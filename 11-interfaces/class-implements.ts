// Sınıf implements ile arayüzün bütün üyelerini sağlamak zorundadır

interface Yazdirilabilir {
    baslik: string;
    yazdir(): void;
}

class Rapor implements Yazdirilabilir {
    baslik: string;

    constructor(baslik: string) {
        this.baslik = baslik;
    }

    yazdir(): void {
        console.log(this.baslik);
    }
}

const rapor: Yazdirilabilir = new Rapor("Günlük rapor");

rapor.yazdir();

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
