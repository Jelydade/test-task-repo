const fs = require('fs');

function generateChristmasTree(floors, outputPath) {
    if (floors < 1) {
        throw new Error('Количество этажей должно быть больше 0');
    }

    const tree = [];
    
    // Генерируем этажи
    for (let i = 0; i < floors; i++) {
        const starsCount = 1 + i * 2;
        const spacesCount = floors - i - 1;
        
        let row = ' '.repeat(spacesCount);
        
        for (let j = 0; j < starsCount; j++) {
            if (j % 2 === 0) {
                row += '*';
            } else {
                row += '@';
            }
        }
        
        tree.push(row);
    }
    
    // Специальные случаи
    if (floors === 1) {
        tree[0] = '  *';
        tree.unshift('  W');
    } else if (floors === 2) {
        tree[0] = '  *';
        tree[1] = ' *@*';
        tree.unshift('  W');
    } else {
        const topSpaces = floors - 1;
        tree.unshift(' '.repeat(topSpaces) + 'W');
    }
    
    // Ствол
    const bottomWidth = 1 + (floors - 1) * 2;
    const trunkSpaces = Math.max(0, Math.floor((bottomWidth - 5) / 2));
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
