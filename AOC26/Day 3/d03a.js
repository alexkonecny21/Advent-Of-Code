const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split("\n");

let allHashtags = [];

// vyberem vsetky hastgagy z textu a ulozim ich do pola allHashtags 
for(let y = 0; y < input.length; y++){
    for(let x = 0; x < input[y].length; x++){
        if(input[y][x] === '#'){
            allHashtags.push([x, y]);
        }
    }
}

let numberOfHashtags = 0;

for(let i = 0; i < allHashtags.length; i++){
    // vyberem x a y daneho hashtagu, toto je suradnica laveho horneho rohu
    let x = allHashtags[i][0];
    let y = allHashtags[i][1];
   
    // size je vzdialensot medzi rohmi
    for(let size = 1; size < input.length; size++){
        if(
            y + size < input.length && // zistim ci som nevysiel z mriezky dole
            x + size < input[y].length && // zistim ci som nevysiel z mriezky na pravo 
            input[y][x + size] == '#' && // pravy horny
            input[y + size][x] == '#' && // lavy dolny
            input[y + size][x + size] == '#' // pravy dolny
        ) numberOfHashtags++;
    }
}

console.log(numberOfHashtags);