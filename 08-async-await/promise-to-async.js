// Aynı akış: önce kullanıcıyı al, sonra selamlama metnini üret

function kullaniciGetir() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ ad: "Buse" });
        }, 40);
    });
}

function selamla(ad) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Merhaba, ${ad}`);
        }, 40);
    });
}

// Promise zinciri

kullaniciGetir()
    .then((kullanici) => selamla(kullanici.ad))
    .then((mesaj) => {
        console.log("Zincir:", mesaj);
    });

// Aynı iş async/await ile

async function karsila() {
    const kullanici = await kullaniciGetir();
    const mesaj = await selamla(kullanici.ad);
    console.log("async/await:", mesaj);
}

karsila();
