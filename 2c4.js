async function tododododo(url) {
    try {
        const link = await fetch(url);

        const todoss = await link.json();
        const arr = [];
        for(let i = 0; i < todoss.length; ++i) {
            if(todoss[i].completed == false) arr.push(todoss[i]);
        }
        return arr;
    }catch {
        throw new Error("Ошибка");
    }
}


(async() => {
    try {
        const todos = await tododododo("https://jsonplaceholder.typicode.com/todos");

    console.log("falsy todos");
    console.log(todos);
    }catch {
        console.log("Ошибка");
    }
})();