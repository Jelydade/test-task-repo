const { generateChristmasTree } = require('./christmas-tree.js');

function runTests() {
    console.log('Запуск тестов...\n');
    
    let passedTests = 0;
    let totalTests = 0;
    
    function testSingleFloor() {
        totalTests++;
        console.log('Тест 1: Генерация ёлки с 1 этажом');
        
        try {
            const result = generateChristmasTree(1, '');
            const expected = '  W\n  *\nTTTTT\nTTTTT';
            
            if (result === expected) {
                console.log('✅ Тест пройден');
                passedTests++;
            } else {
                console.log('❌ Тест провален');
                console.log('Ожидалось:', expected);
                console.log('Получено:', result);
            }
        } catch (error) {
            console.log('❌ Тест провален с ошибкой:', error.message);
        }
        console.log('');
    }
    
    function testTwoFloors() {
        totalTests++;
        console.log('Тест 2: Генерация ёлки с 2 этажами');
        
        try {
            const result = generateChristmasTree(2, '');
            const expected = '     W\n     *\n@ * * * * *\n   TTTTT\n   TTTTT';
            
            if (result === expected) {
                console.log('✅ Тест пройден');
                passedTests++;
            } else {
                console.log('❌ Тест провален');
                console.log('Ожидалось:', expected);
                console.log('Получено:', result);
            }
        } catch (error) {
            console.log('❌ Тест провален с ошибкой:', error.message);
        }
        console.log('');
    }
    
    function testThreeFloors() {
        totalTests++;
        console.log('Тест 3: Генерация ёлки с 3 этажами');
        
        try {
            const result = generateChristmasTree(3, '');
            const expected = '         W\n         *\n    @ * * * * *\n* * * * * * * * * @\n       TTTTT\n       TTTTT';
            
            if (result === expected) {
                console.log('✅ Тест пройден');
                passedTests++;
            } else {
                console.log('❌ Тест провален');
                console.log('Ожидалось:', expected);
                console.log('Получено:', result);
            }
        } catch (error) {
            console.log('❌ Тест провален с ошибкой:', error.message);
        }
        console.log('');
    }
    
    function testFourFloors() {
        totalTests++;
        console.log('Тест 4: Генерация ёлки с 4 этажами');
        
        try {
            const result = generateChristmasTree(4, '');
            const expected = '             W\n             *\n        @ * * * * *\n    * * * * * * * * * @\n@ * * * * * * * * * * * * *\n           TTTTT\n           TTTTT';
            
            if (result === expected) {
                console.log('✅ Тест пройден');
                passedTests++;
            } else {
                console.log('❌ Тест провален');
                console.log('Ожидалось:', expected);
                console.log('Получено:', result);
            }
        } catch (error) {
            console.log('❌ Тест провален с ошибкой:', error.message);
        }
        console.log('');
    }
    
    function testFiveFloors() {
        totalTests++;
        console.log('Тест 5: Генерация ёлки с 5 этажами');
        
        try {
            const result = generateChristmasTree(5, '');
            const expected = '                 W\n                 *\n            @ * * * * *\n        * * * * * * * * * @\n    @ * * * * * * * * * * * * *\n* * * * * * * * * * * * * * * * * @\n               TTTTT\n               TTTTT';
            
            if (result === expected) {
                console.log('✅ Тест пройден');
                passedTests++;
            } else {
                console.log('❌ Тест провален');
                console.log('Ожидалось:', expected);
                console.log('Получено:', result);
            }
        } catch (error) {
            console.log('❌ Тест провален с ошибкой:', error.message);
        }
        console.log('');
    }
    
    function testSixFloors() {
        totalTests++;
        console.log('Тест 6: Генерация ёлки с 6 этажами');
        
        try {
            const result = generateChristmasTree(6, '');
            const expected = '                     W\n                     *\n                @ * * * * *\n            * * * * * * * * * @\n        @ * * * * * * * * * * * * *\n    * * * * * * * * * * * * * * * * * @\n@ * * * * * * * * * * * * * * * * * * * *\n                   TTTTT\n                   TTTTT';
            
            if (result === expected) {
                console.log('✅ Тест пройден');
                passedTests++;
            } else {
                console.log('❌ Тест провален');
                console.log('Ожидалось:', expected);
                console.log('Получено:', result);
            }
        } catch (error) {
            console.log('❌ Тест провален с ошибкой:', error.message);
        }
        console.log('');
    }
    
    testSingleFloor();
    testTwoFloors();
    testThreeFloors();
    testFourFloors();
    testFiveFloors();
    testSixFloors();
    
    console.log(`Результаты тестов: ${passedTests}/${totalTests} пройдено`);
    
    if (passedTests === totalTests) {
        console.log('Все тесты пройдены успешно!');
    } else {
        console.log('Некоторые тесты провалены');
    }
}

if (require.main === module) {
    runTests();
}

module.exports = { runTests };
