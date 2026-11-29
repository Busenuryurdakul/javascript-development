interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

interface TransformedUser {
    fullName: string;
    email: string;
    status: "active" | "inactive";
}

const users: User[] = [
    { id: 1, name: "Buse Nur", email: "buse@example.com", isActive: true },
    { id: 2, name: "Ali", email: "ali@example.com", isActive: false },
    { id: 3, name: "Meryem", email: "meryem@example.com", isActive: true }
];

const transformed: TransformedUser[] = users
    .filter((user) => user.isActive)
    .map((user) => {
        return {
            fullName: user.name,
            email: user.email,
            status: user.isActive ? "active" : "inactive"
        };
    });

console.log(transformed);

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
