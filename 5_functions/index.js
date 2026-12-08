/*
//Задача 1 — расчитать возраст по году
function getAge(year) {
    let currentDate = new Date();
    let currentYear = currentDate.getFullYear();
    return currentYear - year;
}

console.log(getAge(2007));
*/


/*
//Задача 2 — отфильтровать массив почт
function filter(white, black) {
    let filtered = [];

    for (let i = 0; i < white.length; i++) {
        let flag = false;
        for (let j = 0; j < black.length; j++) {
            if (white[i] === black[j]) {
                flag = true;
                break;
            }
        }
        if (flag === false) {
            filtered.push(white[i]);
        }
    }
    return filtered;
}

let whiteList = ['my-email@gmail.ru', 'jsfunc@mail.ru', 'annavkmail@vk.ru', 'fullname@skill.ru', 'goodday@day.ru'];
let blackList = ['jsfunc@mail.ru', 'goodday@day.ru'];

let result = filter(whiteList, blackList);
console.log(result);
*/

//Задача 3 — сортировка элементов массива
function arrSort(arr){
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    console.log(arr);
}

arrSort([2,5,1,3,4]);