   function getRandomInt(min, max) { // створюємо ф-цію випадкового числа
    return Math.floor(Math.random() * (max - min + 1)) + min //Math.random() — генерує випадкове число від 0  до 1
    }
    
 function checkProbabilityTheory(count){ // основна функція, яка виконує перевірку теорії ймовірності
  let a = 0; // створюємо лічильник який буде рахувати к-ть згенерованих а- парні числа
  let b = 0; // b - непарні числа

// запускаєм цикл for який знаходиться всередені function checkProbabilityTheory
for (let i = 0; i < count; i++) { //
    let number = getRandomInt(100, 1000); // викликаєм ф-цію  getRandomInt в середені циклу


    if (number % 2 === 0) { //якщо залишок =0  число парне
        a++;// якщо число парне збільшуємо лічильник парних а+1
        continue; // якщо число не парне то if пропускає 
        // команда continue не спрацьовує і переходить до b++, збільшуючи лічильник непарних чисел
    }

    b++; //збільшення лічильника непарних чисел 
}
//  обчислення %
let percent = a / count * 100; //к-ть парних чисел ділю на загальну к-ть генерацій і множу на 100
let percentOdd = b / count * 100; //к-ть непарних чисел ділю на загальну к-ть генерацій і множу на 100

// виводимо результати
console.log('Кількість згенерованих чисел: ' + count);
console.log('Парних чисел: ' + a);
console.log('Непарних чисел: ' + b);
console.log('Відсоток парних: ' + percent);
console.log('Відсоток непарних: ' + percentOdd);
 }

 checkProbabilityTheory(10);