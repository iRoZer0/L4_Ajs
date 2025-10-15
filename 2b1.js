function UserWith(url) {
    return fetch(url)
        .then(response => {
            if (!response.ok) throw new Error("Ошибка");
            return response.json();
        })
        .then(Arr => {
            const arr = [];
            for (let i = 0; i < Arr.length; i++) {
                const user = Arr[i];
                arr.push({
                    id: user.id,
                    name: user.name,
                    username: user.username,
                    email: user.email,
                    phone: user.phone
                });
            }
            return arr;
        });
}

UserWith("https://jsonplaceholder.typicode.com/users")
    .then(users => {
        console.log("Юзеры:");
        console.log(users);
    })
    .catch(() => {
        console.log("Ошибка");
    });