const fs = require('fs');
const text = fs.readFileSync(0, 'utf8').trim();

const colorPattern = "roygbv";

let moves = 0;
let position = 0;

for(let letter of text){
    const targetPosition = colorPattern.indexOf(letter);
    
    let movesCount = (targetPosition - position + 6) % 6;

    if(movesCount === 0){
        movesCount = 6;
    }

    moves += movesCount;
    position = targetPosition;
}

console.log(moves);
