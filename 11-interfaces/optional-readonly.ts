// ? özelliği isteğe bağlı yapar
// readonly yalnızca nesne oluşturulurken değer alır

interface Profil {
    readonly id: number;
    ad: string;
    telefon?: string;
}

const profil: Profil = {
    id: 7,
    ad: "Buse"
};

console.log(profil.id);
console.log(profil.ad);
console.log(profil.telefon);

profil.ad = "Buse Nur";
console.log(profil.ad);

// profil.id = 8;

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
