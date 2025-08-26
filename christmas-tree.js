const fs = require('fs');

function generateChristmasTree(floors, outputPath) {
    if (floors < 1) {
        throw new Error('Количество этажей должно быть больше 0');
    }

    const tree = [];
    
    // Генерируем этажи
    for (let i = 0; i < floors; i++) {
        let starsCount;
        if (i === 0) {
            starsCount = 1;
        } else if (i === 1) {
            starsCount = 6;
        } else if (i === 2) {
            starsCount = 10;
        } else if (i === 3) {
            starsCount = 14;
        } else if (i === 4) {
            starsCount = 18;
        } else {
            starsCount = 1 + i * 4;
        }
        
        // Вычисляем отступы для каждого этажа
        let spacesCount;
        if (i === 0) {
            spacesCount = 4 * floors - 3;
        } else {
            spacesCount = 4 * (floors - i - 1);
        }
        
        let row = ' '.repeat(spacesCount);
        
        // Генерируем символы
        for (let j = 0; j < starsCount; j++) {
            if (i === 0) {
                row += '*';
            } else if (i === 1 && j === 0) {
                row += '@';
            } else if (i > 1 && i % 2 === 1 && j === 0) {
                row += '@';
            } else if (i > 1 && i % 2 === 0 && j === starsCount - 1) {
                row += '@';
            } else {
                row += '*';
            }
            
            if (j < starsCount - 1) {
                row += ' ';
            }
        }
        
        tree.push(row);
    }
    
    // Специальные случаи для верхушки
    if (floors === 1) {
        tree[0] = '  *';
        tree.unshift('  W');
    } else {
        const topSpaces = 4 * floors - 3;
        tree.unshift(' '.repeat(topSpaces) + 'W');
    }
    
    // Ствол
    let trunkSpaces;
    if (floors === 1) {
        trunkSpaces = 0;
    } else {
        trunkSpaces = 4 * floors - 5;
    }
    
    const trunkRow = ' '.repeat(trunkSpaces) + 'TTTTT';
    tree.push(trunkRow);
    tree.push(trunkRow);
    
    const result = tree.join('\n');
    
    if (outputPath && outputPath.trim() !== '') {
        fs.writeFileSync(outputPath, result, 'utf8');
    }
    
    return result;
}

module.exports = { generateChristmasTree };
