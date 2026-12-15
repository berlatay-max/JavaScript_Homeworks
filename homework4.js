   function getRandomInt(min, max) { // 
    return Math.floor(Math.random() * (max - min + 1)) + min
    }
    
 function checkProbabilityTheory(count){ // кількість генерацій
  let a = 0; // парні числа
  let b = 0; // непарні числа

for (let i = 0; i < count; i++) {
    let number = getRandomInt(100, 1000);

    if (number % 2 === 0) {
        a++;
        continue;
    }

    b++;
}

let percent = a / count * 100;
let percentOdd = b / count * 100;

console.log('Кількість згенерованих чисел: ' + count);
console.log('Парних чисел: ' + a);
console.log('Непарних чисел: ' + b);
console.log('Відсоток парних: ' + percent);
console.log('Відсоток непарних: ' + percentOdd);
 }

 checkProbabilityTheory(10);