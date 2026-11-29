// await edilen Promise reject olursa hata fırlar
// Bu hata try...catch ile yakalanır

function bol(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) {
                reject(new Error("Sıfıra bölünemez"));
                return;
            }

            resolve(a / b);
        }, 40);
    });
}

async function hesapla() {
    try {
        const sonuc = await bol(10, 2);
        console.log("10 / 2 =", sonuc);

        const hatali = await bol(10, 0);
        console.log(hatali);
    } catch (hata) {
        console.log("Yakalandı:", hata.message);
    }
}

hesapla();
