//Задача 3 — отфильтровать массив по одному из значений объектов
function filter(mass, propName, value) {
    let filtered = [];

    for (let i = 0; i < mass.length; i++) {
        if (mass[i][propName] == value) {
            filtered.push(mass[i]);
        }
    }
    return filtered;
}

let objects = [{ name: 'Иван', surname: 'Васильев' },
{ name: 'Иван', surname: 'Иванов' },
{ name: 'Пётр', surname: 'Петров' }]

let result = filter(objects, 'name', 'Иван');
console.log(result);