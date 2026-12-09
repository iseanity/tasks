
//Задача 1 — сравнить возраст и вывести имя
let user1 = {
    name: 'Игорь',
    age: 17
};
let user2 = {
    name: 'Оля',
    age: 21
};

function getOlderUser(user1, user2) {
    if (user1.age > user2.age) {
        return user1.name;
    } else {
        return user2.name;
    }
}

let result1 = getOlderUser(user1, user2);
console.log(result1);



//Задача 2 — сравнить возраст и вывести имя из массива
let allUsers = [{ name: 'Валя', age: 11 },
{ name: 'Таня', age: 24 },
{ name: 'Рома', age: 21 },
{ name: 'Надя', age: 34 },
{ name: 'Антон', age: 7 }]

function getOlderUserArray(users) {
    let olderUser = users[0];
    for (let i = 0; i < users.length; i++) {
        if (users[i].age > olderUser.age) {
            olderUser = users[i];
        }
    }
    return olderUser.name;
}

let result2 = getOlderUserArray(allUsers);
console.log(result2);
