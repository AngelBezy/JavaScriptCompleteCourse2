const array1 = ["tween", "twere", "hood"];
const array2 = array1.slice();
array2.push("twill");

// Filling new variables with values from existing object
const [kids, nonsense, suburb] = array2
console.log(`${kids}\n${nonsense}\n${suburb}\n`);
const oddNums = [];
const evenNums = [];
for (let i = 0; i < 20; i++){
    if (i % 2 === 0) continue
    // console.log(i)
    if (i > 18){
        break;
    }
}
for (let i = 0; i < 50; i++){
    if (i % 2 !== 0){oddNums.push(i);}
    else evenNums.push(i)
}
console.log(`Even numbers: ${evenNums}\nOdd numbers: ${oddNums}`)

const nums = [1, 3, 3, 2, 7, 4, 0]

// Doing maths with array numbers
function multiplyArrayNums(nums) {

    const multipliedNums = [];
    for (let i = 0; i < nums.length; i++) {
        let xnum = nums[i];
        if (xnum === 15){
            return multipliedNums;  // Early break out of the loop.
        }
        multipliedNums.push(xnum * 5);
    }
    return multipliedNums;
}

console.log(multiplyArrayNums(oddNums))