// 1. switch - Bir değeri birden fazla case ile karşılaştırır

const gun = "Cumartesi";

switch (gun) {
    case "Pazartesi":
        console.log("Haftanın ilk günü");
        break;
    case "Cuma":
        console.log("Haftanın son iş günü");
        break;
    case "Cumartesi":
    case "Pazar":
        console.log("Hafta sonu");
        break;
    default:
        console.log("Hafta içi");
}

// 2. break olmazsa sonraki case de çalışır (fall-through)

const seviye = 2;

switch (seviye) {
    case 1:
        console.log("Seviye 1");
    case 2:
        console.log("Seviye 2");
    case 3:
        console.log("Seviye 3");
        break;
    default:
        console.log("Bilinmeyen seviye");
}

// 3. switch ifadesi ile karşılaştırma katı eşitlik (===) kullanır

const kod = "404";

switch (kod) {
    case 404:
        console.log("Sayı 404 ile eşleşti");
        break;
    case "404":
        console.log("Metin 404 ile eşleşti");
        break;
    default:
        console.log("Eşleşme yok");
}
