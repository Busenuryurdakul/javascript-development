// Görev: Her nesneye canVote ekle (yaş 18 ve üzeriyse true)
// Spread orijinal nesneyi kopyalar, yeni özellik ekler

const oyHakkiEkle = (kisiler) => {
    return kisiler.map((kisi) => {
        return {
            ...kisi,
            canVote: kisi.age >= 18
        };
    });
};

const kisiler = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 17 },
    { name: "Cem", age: 18 }
];

const sonuc = oyHakkiEkle(kisiler);

console.log(sonuc);
console.log("Orijinal dizi değişmedi:", kisiler[0]);
