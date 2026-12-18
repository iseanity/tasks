// Этап 1. Создайте функцию, генерирующую массив парных чисел. Пример массива, который должна возвратить функция: [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8].count - количество пар.

function createNumbersArray(count) {
    let i = 1;
    const mass = [];
    while (i <= count) {
        mass.push(i);
        mass.push(i);
        i++;
    }
    return mass;
}

// Этап 2. Создайте функцию перемешивания массива.Функция принимает в аргументе исходный массив и возвращает перемешанный массив. arr - массив чисел

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;
}

function createCard(number) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.textContent = number;
    card.dataset.number = number;
    return card;
}

// Этап 3. Используйте две созданные функции для создания массива перемешанными номерами. На основе этого массива вы можете создать DOM-элементы карточек. У каждой карточки будет свой номер из массива произвольных чисел. Вы также можете создать для этого специальную функцию. count - количество пар.

function startGame(count) {
    const board = document.getElementById('board');
    board.innerHTML = '';
    const controls = document.getElementById('controls');
    controls.innerHTML = '';

    let firstCard = null;
    let lock = false;
    let matchedCount = 0;
    const totalPairs = count;

    function onCardClick(card) {
        if (lock) return;
        if (card.classList.contains('matched')) return;
        if (card === firstCard) return;
        card.classList.add('open');
        if (!firstCard) {
            firstCard = card;
            return;
        }
        const isMatch = firstCard.dataset.number === card.dataset.number;
        if (isMatch) {
            firstCard.classList.add('matched');
            card.classList.add('matched');
            firstCard = null;
            matchedCount++;

            if (matchedCount === totalPairs) {
                const restartButton = document.createElement('button');
                restartButton.textContent = 'Сыграть ещё раз';
                restartButton.addEventListener('click', () => startGame(count));
                controls.append(restartButton);
            }
        } else {
            lock = true;
            setTimeout(() => {
                firstCard.classList.remove('open');
                card.classList.remove('open');
                firstCard = null;
                lock = false;
            }, 1000);
        }
    }

    const numbers = shuffle(createNumbersArray(count));
    numbers.forEach(number => {
        const card = createCard(number);
        card.addEventListener('click', () => onCardClick(card));
        board.append(card);
    });
}


startGame(8);
