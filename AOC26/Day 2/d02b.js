const fs = require('fs');
const text = fs.readFileSync(0, 'utf8').trim();

const colorPattern = "roygbv";
const rearangedColorPattern = "rvbgyo";

let moves = 0;
let position = 0;

let rearangedText = "";

for(const color of rearangedColorPattern){
    for(const letter of text){
        if(letter == color) rearangedText += color;
    }
}

for(let letter of rearangedText){
    const targetPosition = colorPattern.indexOf(letter);
    
    let movesCount = (targetPosition - position + 6) % 6;

    if(movesCount === 0){
        movesCount = 6;
    }

    moves += movesCount;
    position = targetPosition;
}

console.log(moves);
