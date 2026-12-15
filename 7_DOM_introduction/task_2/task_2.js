
let studentObj = { name: 'Игорь', age: 17 }

function createStudentCard(studentObj) {
    let div = document.createElement('div');
    document.body.append(div);
    div.style.backgroundColor = '#CCCCFF';
    div.style.height = '100px';
    div.style.width = '150px';
    div.style.padding = '10px';
    div.style.margin = '10px';
    let h2 = document.createElement('h2');
    let span = document.createElement('span');

    h2.textContent = studentObj.name;
    div.append(h2);
    span.textContent = `Возраст: ${studentObj.age} лет`;
    div.append(span);
}

createStudentCard(studentObj);