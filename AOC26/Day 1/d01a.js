const fs = require('fs');
const nums = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/).map(Number);

let IDs = [];

nums.forEach(id => {
    const existingObject = IDs.find((obj) => obj.id == id);

    if(existingObject === undefined){
        IDs.push(
            {
                id,
                count: 1
            }
        );
    }else{
        existingObject.count++;
    }
});

IDs.sort((a, b) => b.count - a.count);

console.log(IDs[0].id * IDs[1].id * IDs[2].id);
