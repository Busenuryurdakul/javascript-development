// İlk Promise 1 saniye sonra string üretir
// İkinci Promise o stringi alır, büyük harfe çevirir ve 1 saniye sonra döner

function ilkAdim(): Promise<string> {
    return new Promise((resolve: (deger: string) => void) => {
        setTimeout(() => {
            resolve("merhaba typescript");
        }, 1000);
    });
}

function ikinciAdim(metin: string): Promise<string> {
    return new Promise((resolve: (deger: string) => void) => {
        setTimeout(() => {
            resolve(metin.toUpperCase());
        }, 1000);
    });
}

ilkAdim()
    .then((metin: string): Promise<string> => ikinciAdim(metin))
    .then((sonuc: string): void => {
        console.log(sonuc);
    });

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
