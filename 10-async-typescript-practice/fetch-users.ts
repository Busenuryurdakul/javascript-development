// Kullanıcı nesnesinin şekli derlemede zorunlu tutulur

interface User {
    id: number;
    name: string;
    email: string;
}

function fetchUsers(): Promise<User[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const kullanicilar: User[] = [
                { id: 1, name: "Buse", email: "buse@example.com" },
                { id: 2, name: "Ali", email: "ali@example.com" }
            ];

            resolve(kullanicilar);
        }, 80);
    });
}

function fetchUsersHata(): Promise<User[]> {
    return new Promise((_resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Kullanıcılar alınamadı"));
        }, 80);
    });
}

async function kullanicilariYaz(): Promise<void> {
    try {
        const users: User[] = await fetchUsers();
        console.log(users);
    } catch (error) {
        console.log(error);
    }

    try {
        const users: User[] = await fetchUsersHata();
        console.log(users);
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
}

kullanicilariYaz();

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};
