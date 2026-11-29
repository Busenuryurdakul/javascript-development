// any, tip kontrolünü kapatır. Hata derlemede yakalanmaz, dikkatli kullanılmalıdır

let esnek: any = "metin";
esnek = 25;
esnek = true;

console.log(esnek);

// void, değer döndürmeyen fonksiyonun dönüş tipidir

function yazdir(mesaj: string): void {
    console.log(mesaj);
}

yazdir("Tip kontrolü çalıştı");

// void fonksiyondan değer döndürmek derleme hatasıdır:
// function yanlis(): void {
//     return 1;
// }

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
