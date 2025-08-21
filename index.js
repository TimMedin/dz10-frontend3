console.log('ЗАВДАННЯ 1:');

const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];

function countItems(array, condition) {
    let count = 0;
    for (const element of array) {
        if (condition(element)) {
            count++;
        }
    }
    return count;
}

const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;

console.log('Парних чисел:', countItems(numbers, isEven));    
console.log('Чисел більше 10:', countItems(numbers, isLarge)); 
console.log('Коротких слів:', countItems(words, isShort));   

console.log('\n');

console.log('ЗАВДАННЯ 2:');

const calculate = (a, b, operation) => operation(a, b);

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) {
        return 'Помилка: Ділення на нуль неможливе!';
    }
    return a / b;
};

console.log('10 + 5 =', calculate(10, 5, add));      
console.log('10 - 5 =', calculate(10, 5, subtract)); 
console.log('10 × 5 =', calculate(10, 5, multiply));
console.log('10 ÷ 5 =', calculate(10, 5, divide));  
console.log('10 ÷ 0 =', calculate(10, 0, divide));   

console.log('\n');

console.log('ЗАВДАННЯ 3:');

function repeatMessage(times, messageCreator) {
    for (let i = 0; i < times; i++) {
        messageCreator(i);
    }
}

console.log('Привітання:');
repeatMessage(3, (i) => {
    console.log(`Привіт! Це повідомлення номер ${i + 1}`);
});

console.log('\nЗворотний відлік:');
repeatMessage(5, (i) => {
    console.log(`До старту залишилося: ${5 - i}`);
});

console.log('\nГенератор зірочок:');
repeatMessage(4, (i) => {
    console.log('⭐'.repeat(i + 1));
});

console.log('\nТаблиця множення на 3:');
repeatMessage(5, (i) => {
    const num = i + 1;
    console.log(`3 × ${num} = ${3 * num}`);
});