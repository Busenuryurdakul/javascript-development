// reduce diziyi tek bir değere indirir
// İlk argüman biriken sonuç, ikinci argüman sıradaki elemandır
// 0, toplamın başlangıç değeridir

const sayilar = [10, 20, 30];

const toplam = sayilar.reduce((birikim, sayi) => birikim + sayi, 0);

console.log(toplam);
