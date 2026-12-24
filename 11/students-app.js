(function () {
    const API_URL = 'http://localhost:3000/api/todos';

    let studentsList = [];
    let sortField = null;
    let sortDir = 1;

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

    function createStudentItemElement(studentObj, { onDelete }) {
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

        const tdActions = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('btn', 'btn-danger', 'btn-sm');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.addEventListener('click', () => {
            onDelete({ studentObj, element: tr });
        });
        tdActions.append(deleteBtn);
        tr.append(tdActions);

        return tr;
    }

    function renderStudentsTable(studentsArray, tbody, handlers) {
        tbody.innerHTML = '';
        studentsArray.forEach(student => {
            tbody.append(createStudentItemElement(student, handlers));
        });
    }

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

    function getFilterValues() {
        return {
            name: document.getElementById('filterName').value.trim().toLowerCase(),
            faculty: document.getElementById('filterFaculty').value.trim().toLowerCase(),
            startYear: document.getElementById('filterStartYear').value.trim(),
            endYear: document.getElementById('filterEndYear').value.trim(),
        };
    }

    function filterStudents(students, filterValues) {
        return students.filter(student => {
            if (filterValues.name) {
                const haystack = `${student.surname} ${student.name} ${student.middleName}`.toLowerCase();
                if (!haystack.includes(filterValues.name)) return false;
            }
            if (filterValues.faculty) {
                if (!student.faculty.toLowerCase().includes(filterValues.faculty)) return false;
            }
            if (filterValues.startYear) {
                if (student.startYear !== Number(filterValues.startYear)) return false;
            }
            if (filterValues.endYear) {
                if (student.startYear + 4 !== Number(filterValues.endYear)) return false;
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

    async function fetchStudents() {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data.map(s => ({ ...s, birthDate: new Date(s.birthDate) }));
    }

    async function createStudent(student) {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...student,
                birthDate: student.birthDate.toISOString().slice(0, 10),
            }),
        });
        return response.json();
    }

    async function deleteStudent(id) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    }

    async function createStudentsApp(container) {
        const studentForm = document.getElementById('addStudentForm');
        const errorsBox = document.getElementById('formErrors');
        const tbody = document.getElementById('studentsTableBody');
        const birthInput = document.getElementById('birthDate');

        function updateTable() {
            renderStudentsTable(getVisibleStudents(), tbody, handlers);
        }

        const handlers = {
            async onDelete({ studentObj, element }) {
                if (!confirm('Вы уверены?')) {
                    return;
                }
                await deleteStudent(studentObj.id);
                element.remove();
                studentsList = studentsList.filter(s => s.id !== studentObj.id);
                updateTable();
            },
        };

        studentsList = await fetchStudents();
        updateTable();

        studentForm.addEventListener('submit', async e => {
            e.preventDefault();

            const values = {
                surname: document.getElementById('surname').value.trim(),
                name: document.getElementById('name').value.trim(),
                middleName: document.getElementById('middleName').value.trim(),
                birthDate: birthInput.valueAsDate,
                startYear: document.getElementById('startYear').value.trim(),
                faculty: document.getElementById('faculty').value.trim(),
            };

            const errors = validateForm(values);

            if (errors.length > 0) {
                errorsBox.innerHTML = errors.map(err => `<div>${err}</div>`).join('');
                return;
            }

            errorsBox.innerHTML = '';

            const saved = await createStudent({
                name: values.name,
                surname: values.surname,
                middleName: values.middleName,
                birthDate: values.birthDate,
                startYear: Number(values.startYear),
                faculty: values.faculty,
            });
            studentsList.push({ ...saved, birthDate: new Date(saved.birthDate) });
            studentForm.reset();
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
    }

    window.createStudentsApp = createStudentsApp;
})();