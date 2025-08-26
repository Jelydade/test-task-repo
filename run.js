const { generateChristmasTree } = require('./christmas-tree.js');

const args = process.argv.slice(2);

if (args.length < 2) {
    console.log('Использование: node run.js <количество_этажей> <путь_к_файлу>');
    console.log('Пример: node run.js 5 my-tree.txt');
    process.exit(1);
}

const floors = parseInt(args[0]);
const outputPath = args[1];

if (isNaN(floors) || floors < 1) {
    console.error('Ошибка: количество этажей должно быть положительным числом');
    process.exit(1);
}

try {
    const result = generateChristmasTree(floors, outputPath);
    console.log(`Ёлка с ${floors} этажами успешно создана в файле ${outputPath}!`);
    console.log('\nРезультат:');
    console.log(result);
} catch (error) {
    console.error('Ошибка:', error.message);
    process.exit(1);
}
