
function createStudentCard(name, age) {
    let div = document.createElement('div');
    document.body.append(div);
    div.style.backgroundColor = '#CCCCFF';
    div.style.height = '100px';
    div.style.width = '150px';
    div.style.padding = '10px';
    div.style.margin = '10px';
    let h2 = document.createElement('h2');
    let span = document.createElement('span');

    h2.textContent = name;
    div.append(h2);
    span.textContent = `Возраст: ${age} лет`;
    div.append(span);
}

createStudentCard('Игорь', 17);

createStudentCard('Игорь', 18);