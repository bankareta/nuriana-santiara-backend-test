function d(n) {
    let sum = n;
    while (n > 0) {
        sum += n % 10;
        n = Math.floor(n / 10);
    }
    return sum;
}

const MAX = 50000;

let hasGenerator = new Array(MAX + 1).fill(false);

for (let i = 1; i <= MAX; i++) {
    let generated = d(i);
    if (generated <= MAX) {
        hasGenerator[generated] = true;
    }
}

let selfNumbers = [];
for (let i = 1; i <= MAX; i++) {
    if (!hasGenerator[i]) {
        selfNumbers.push(i);
    }
}
let total = selfNumbers.reduce((a, b) => a + b, 0);

console.log(total);