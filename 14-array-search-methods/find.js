// find, koşulu sağlayan ilk elemanı döndürür
// Hiçbiri uymazsa sonuç undefined olur

const urunler = [
    { id: 1, ad: "Klavye" },
    { id: 2, ad: "Mouse" },
    { id: 3, ad: "Ekran" }
];

const mouse = urunler.find((urun) => urun.id === 2);
const yok = urunler.find((urun) => urun.id === 9);

console.log(mouse);
console.log(yok);
