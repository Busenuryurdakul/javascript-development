// async fonksiyon her zaman bir Promise döndürür
// await yalnızca async fonksiyonun içinde kullanılır
// await, Promise sonuçlanana kadar bu fonksiyonun devamını bekletir
// Dışarıdaki kod beklemeye devam etmez

function bekle(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

async function selamVer() {
    return "Merhaba";
}

console.log("selamVer bir Promise mi?", selamVer() instanceof Promise);

async function siraylaYaz() {
    console.log("1 - await öncesi");
    await bekle(50);
    console.log("3 - await sonrası");
}

console.log("0 - çağrıdan önce");
siraylaYaz();
console.log("2 - async beklerken bu satır çalışır");
