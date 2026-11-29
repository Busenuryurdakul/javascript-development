// Callback hell: Her asenkron adım bir öncekinin içine yuvalanınca
// kod sağa doğru piramit gibi kayar ve okunması zorlaşır

function girisYap(kullaniciAdi, callback) {
    setTimeout(() => {
        callback(null, { kullaniciAdi, oturum: "oturum-1" });
    }, 30);
}

function profilGetir(oturum, callback) {
    setTimeout(() => {
        callback(null, { oturum, ad: "Buse" });
    }, 30);
}

function siparisleriGetir(profil, callback) {
    setTimeout(() => {
        callback(null, { ad: profil.ad, siparisler: ["Klavye", "Mouse"] });
    }, 30);
}

girisYap("buse", (girisHatasi, oturum) => {
    if (girisHatasi) {
        console.log(girisHatasi.message);
        return;
    }

    profilGetir(oturum.oturum, (profilHatasi, profil) => {
        if (profilHatasi) {
            console.log(profilHatasi.message);
            return;
        }

        siparisleriGetir(profil, (siparisHatasi, sonuc) => {
            if (siparisHatasi) {
                console.log(siparisHatasi.message);
                return;
            }

            console.log(sonuc.ad, sonuc.siparisler);
        });
    });
});
