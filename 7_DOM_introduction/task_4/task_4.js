
let allStudents = [{ name: 'Валя', age: 11 },
{ name: 'Таня', age: 24 },
{ name: 'Рома', age: 21 },
{ name: 'Надя', age: 34 },
{ name: 'Антон', age: 7 }];

let showButton = document.querySelector('.btn')

function createStudentsList(listArr) {
    let ul = document.createElement('ul');
    ul.style.backgroundColor = '#CCCCFF';
    ul.style.width = '150px';
    ul.style.padding = '10px 30px';
    document.body.append(ul);

    for (let i = 0; i < listArr.length; i++) {
        let li = document.createElement('li');
        ul.append(li);

        let h2 = document.createElement('h2');
        h2.textContent = listArr[i].name;
        h2.style.fontSize = '16px';
        li.append(h2);

        let span = document.createElement('span');
        span.textContent = `Возраст: ${listArr[i].age} лет`;
        span.style.fontSize = '14px';
        li.append(span);
    }
}

showButton.addEventListener('click', function () {
    createStudentsList(allStudents);
});