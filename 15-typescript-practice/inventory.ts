interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

const products: Product[] = [
    { id: 1, name: "Klavye", price: 1500, quantity: 2 },
    { id: 2, name: "Mouse", price: 400, quantity: 0 },
    { id: 3, name: "Ekran", price: 8000, quantity: 1 }
];

const toplamDeger: number = products.reduce((birikim, urun) => {
    return birikim + urun.price * urun.quantity;
}, 0);

const bulunan: Product | undefined = products.find((urun) => urun.id === 2);
const stoktaBitenVar: boolean = products.some((urun) => urun.quantity === 0);
const hepsiStokta: boolean = products.every((urun) => urun.quantity > 0);

console.log(toplamDeger);
console.log(bulunan);
console.log(stoktaBitenVar);
console.log(hepsiStokta);

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
