//Задача 1 — проверка пароля
let password = '123456789';

if (password.length >= 4 && (password.includes('-') || password.includes('_'))) {
    console.log('Пароль надёжный');
} else {
    console.log('Пароль недостаточно надёжный');
}


//Задача 2 — привести имя и фамилию к определённому виду

let userName = 'ПеТр';
let userSurname = 'ПетроВич';

let nameChanged = userName.substring(0,1).toUpperCase() + userName.substring(1).toLowerCase();
let surnameChanged = userSurname.substring(0,1).toUpperCase() + userSurname.substring(1).toLowerCase();

console.log(nameChanged, surnameChanged)

console.log(userName === nameChanged ? 'Имя осталось без изменений' : 'Имя было преобразовано');
console.log(userSurname === surnameChanged ? 'Фамилия осталась без изменений' : 'Фамилия была преобразована');


//Задача 3 — проверка на чётность

let number = 8;
console.log(number % 2 === 0 ? 'Число чётное' : 'Число нечётное');