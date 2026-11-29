// Görev: İki sayı ve bir operatör al, sonucu döndür
// Bölmede sıfıra bölmeyi ayrıca ele al

function hesapla(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                return "Sıfıra bölünemez";
            }
            return a / b;
        default:
            return "Geçersiz operatör";
    }
}

console.log(hesapla(10, 4, "+"));
console.log(hesapla(10, 4, "-"));
console.log(hesapla(10, 4, "*"));
console.log(hesapla(10, 4, "/"));
console.log(hesapla(10, 0, "/"));
console.log(hesapla(10, 4, "%"));
