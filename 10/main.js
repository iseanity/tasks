// Этап 2: исходные данные
const studentsList = [
    {
        name: 'Иван',
        surname: 'Иванов',
        middleName: 'Иванович',
        birthDate: new Date(2000, 11, 31),
        startYear: 2019,
        faculty: 'Прикладная математика',
    },
    {
        name: 'Мария',
        surname: 'Петрова',
        middleName: 'Сергеевна',
        birthDate: new Date(2001, 4, 15),
        startYear: 2020,
        faculty: 'Филология',
    },
    {
        name: 'Алексей',
        surname: 'Сидоров',
        middleName: 'Петрович',
        birthDate: new Date(1999, 7, 3),
        startYear: 2018,
        faculty: 'Информатика',
    },
    {
        name: 'Ольга',
        surname: 'Кузнецова',
        middleName: 'Андреевна',
        birthDate: new Date(2002, 1, 20),
        startYear: 2021,
        faculty: 'Экономика',
    },
    {
        name: 'Дмитрий',
        surname: 'Смирнов',
        middleName: 'Олегович',
        birthDate: new Date(2000, 9, 10),
        startYear: 2019,
        faculty: 'Информатика',
    },
];


function formatDate(date) {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
}

function getAge(birthDate) {
    const now = new Date();
    let age = now.getFullYear() - birthDate.getFullYear();
    const monthDiff = now.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function getCourseInfo(startYear) {
    const endYear = startYear + 4;
    const now = new Date();
    const septemberEnd = new Date(endYear, 8, 1);

    if (now >= septemberEnd) {
        return { range: `${startYear}-${endYear}`, label: 'закончил' };
    }

    const academicStartYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const course = academicStartYear - startYear + 1;
    return { range: `${startYear}-${endYear}`, label: `${course} курс` };
}

// Этап 3: одна строка таблицы
function getStudentItem(studentObj) {
    const tr = document.createElement('tr');

    const tdName = document.createElement('td');
    tdName.textContent = `${studentObj.surname} ${studentObj.name} ${studentObj.middleName}`;
    tr.append(tdName);

    const tdFaculty = document.createElement('td');
    tdFaculty.textContent = studentObj.faculty;
    tr.append(tdFaculty);

    const tdBirth = document.createElement('td');
    tdBirth.textContent = `${formatDate(studentObj.birthDate)} (${getAge(studentObj.birthDate)} лет)`;
    tr.append(tdBirth);

    const tdStudy = document.createElement('td');
    const { range, label } = getCourseInfo(studentObj.startYear);
    tdStudy.textContent = `${range} (${label})`;
    tr.append(tdStudy);

    return tr;
}

// Этап 4: отрисовка всей таблицы
function renderStudentsTable(studentsArray) {
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';
    studentsArray.forEach(student => {
        tbody.append(getStudentItem(student));
    });
}

let sortField = null;
let sortDir = 1;

// Этап 6: сортировка
function sortStudents(students, field) {
    return [...students].sort((a, b) => {
        switch (field) {
            case 'fullName': {
                const fa = `${a.surname} ${a.name} ${a.middleName}`;
                const fb = `${b.surname} ${b.name} ${b.middleName}`;
                return fa.localeCompare(fb, 'ru') * sortDir;
            }
            case 'faculty':
                return a.faculty.localeCompare(b.faculty, 'ru') * sortDir;
            case 'birthDate':
                return (a.birthDate - b.birthDate) * sortDir;
            case 'startYear':
                return (a.startYear - b.startYear) * sortDir;
            default:
                return 0;
        }
    });
}

// Этап 7: фильтрация
function getFilterValues() {
    return {
        name: document.getElementById('filterName').value.trim().toLowerCase(),
        faculty: document.getElementById('filterFaculty').value.trim().toLowerCase(),
        startYear: document.getElementById('filterStartYear').value.trim(),
        endYear: document.getElementById('filterEndYear').value.trim(),
    };
}

function filterStudents(students, filters) {
    return students.filter(student => {
        if (filters.name) {
            const haystack = `${student.surname} ${student.name} ${student.middleName}`.toLowerCase();
            if (!haystack.includes(filters.name)) return false;
        }
        if (filters.faculty) {
            if (!student.faculty.toLowerCase().includes(filters.faculty)) return false;
        }
        if (filters.startYear) {
            if (student.startYear !== Number(filters.startYear)) return false;
        }
        if (filters.endYear) {
            if (student.startYear + 4 !== Number(filters.endYear)) return false;
        }
        return true;
    });
}

function getVisibleStudents() {
    let list = filterStudents(studentsList, getFilterValues());
    if (sortField) {
        list = sortStudents(list, sortField);
    }
    return list;
}

function updateTable() {
    renderStudentsTable(getVisibleStudents());
}

// Этап 5: валидация и добавление
function validateForm(values) {
    const errors = [];

    const required = [
        ['surname', 'Фамилия'],
        ['name', 'Имя'],
        ['middleName', 'Отчество'],
        ['faculty', 'Факультет'],
    ];
    for (const [key, label] of required) {
        if (!values[key]) {
            errors.push(`Поле «${label}» обязательно для заполнения`);
        }
    }

    const now = new Date();
    const minDate = new Date(1900, 0, 1);
    if (!values.birthDate) {
        errors.push('Дата рождения обязательна для заполнения');
    } else if (values.birthDate < minDate || values.birthDate > now) {
        errors.push('Дата рождения должна быть в диапазоне от 01.01.1900 до текущей даты');
    }

    if (!values.startYear) {
        errors.push('Год начала обучения обязателен для заполнения');
    } else {
        const year = Number(values.startYear);
        if (!Number.isInteger(year) || year < 2000 || year > now.getFullYear()) {
            errors.push(`Год начала обучения должен быть в диапазоне от 2000 до ${now.getFullYear()}`);
        }
    }

    return errors;
}

document.getElementById('addStudentForm').addEventListener('submit', (event) => {
    event.preventDefault();

    const form = event.target;
    const birthInput = document.getElementById('birthDate');

    const values = {
        surname: document.getElementById('surname').value.trim(),
        name: document.getElementById('name').value.trim(),
        middleName: document.getElementById('middleName').value.trim(),
        birthDate: birthInput.valueAsDate, // объект Date или null
        startYear: document.getElementById('startYear').value.trim(),
        faculty: document.getElementById('faculty').value.trim(),
    };

    const errors = validateForm(values);
    const errorsBox = document.getElementById('formErrors');

    if (errors.length > 0) {
        errorsBox.innerHTML = errors.map(e => `<div>${e}</div>`).join('');
        return;
    }

    errorsBox.innerHTML = '';

    studentsList.push({
        name: values.name,
        surname: values.surname,
        middleName: values.middleName,
        birthDate: values.birthDate,
        startYear: Number(values.startYear),
        faculty: values.faculty,
    });

    form.reset();
    updateTable();
});

document.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
        const field = th.dataset.sort;
        if (sortField === field) {
            sortDir *= -1;
        } else {
            sortField = field;
            sortDir = 1;
        }
        updateTable();
    });
});

['filterName', 'filterFaculty', 'filterStartYear', 'filterEndYear'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateTable);
});

updateTable();