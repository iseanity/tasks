/*
//Задача 1 — генерация массива
let mass = [];
let count = 10;
let n = 5;
let m = -10;
let min = Math.min(n, m);

for (let i = 0; i < count; i++) {
    mass.push(Math.round(Math.random() * Math.abs(n - m)) + min);
}

console.log(mass);
*/


/*
//Задача 2 — перемешивание массива
let mass = [];
let count = 7;
let temp = 0;
for (let i = 1; i <= count; i++) {
    mass.push(i);
}

for (let i = mass.length - 1; i > 0; i--) {
    let j = Math.round(Math.random() * (mass.length - 1));
    temp = mass[i];
    mass[i] = mass[j];
    mass[j] = temp;
}

console.log(mass);



//Задача 3 — поиск индекса нужного элемента

let index = -1;
let n = 1;
for (let i = 0; i < mass.length; i++) {
    if (mass[i] == n) {
        index = i;
        break;
    }
}
console.log(index != -1 ? `Индекс элемента ${index}` : 'Элемент не найден');

*/

//Задача 4 — обьединение массивов
let arr1 = [1, 2, 3];
let arr2 = [3, 4];
let newMass = arr1.length + arr2.length;
let arr3 = [];
for (let i = 0; i < newMass; i++) {
    if (i <= arr1.length - 1) {
        arr3.push(arr1[i]);
    }
    if (i > arr1.length - 1) {
        arr3.push(arr2[i - arr1.length]);
    }
}

console.log(arr3);