/*
//Задача 1 — площадь прямоугольника
let x1 = 8;
let y1 = 1;

let x2 = 5;
let y2 = 1;

let length = Math.abs(x1 - x2);
let width = Math.abs(y1 - y2);

console.log('Площадь равна', length * width)*/


/*
//Задача 2 — округление и сравнение дробных частей
let a = 13.890123;
let b = 2.891564;
let n = 3;

let aPart= Math.floor(a % 1 * Math.pow(10, n))
let bPart= Math.floor(b % 1 * Math.pow(10, n))

console.log('Дробная часть a', aPart);
console.log('Дробная часть b', bPart);
console.log('a > b', aPart > bPart);
console.log('a < b', aPart < bPart);
console.log('a >= b', aPart >= bPart);
console.log('a <= b', aPart <= bPart);
console.log('a === b', aPart === bPart);
console.log('a != b', aPart != bPart);*/


//Задача 3 — генератор случайных чисел и их сравнение
let n = -3;
let m = -10;

let range = Math.abs(m - n);
let numberInRange1 = Math.round(Math.random() * range);
let numberInRange2 = Math.round(Math.random() * range);
let min = Math.min(n, m);
let numb1 = min + numberInRange1;
let numb2 = min + numberInRange2;
console.log('Произвольное число 1', numb1);
console.log('Произвольное число 2', numb2);
console.log('число 1 > число 2', numb1 > numb2);
console.log('число 1 < число 2', numb1 < numb2);
console.log('число 1 >= число 2', numb1 >= numb2);
console.log('число 1 <= число 2', numb1 <= numb2);
console.log('число 1 === число 2', numb1 === numb2);
console.log('число 1 != число 2', numb1 != numb2);