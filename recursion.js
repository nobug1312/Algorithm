//write 2 functions that find the factorial (giai thừa) of any number. One should use recursive, the orther should just use a for loop
// factorial : 5! = 5 * 4 * 3 * 2 * 1;
function findFactorialRecursive(number) {
    if (number === 2) { // điều kiện dừng chọn 2 vì khi số nào nhân cho 1 cũng bằng chính nó nên phép tính đó không cần tính vào vòng loop
        return 2;
    }
    return number * findFactorialRecursive(number - 1);
}
console.log(findFactorialRecursive(5));

function findFactorialIterative(number) {
    let answer = 1;
    if (typeof (number) !== "number") {
        return;
    }

    for (let i = 1; i <= number; i++) {
        answer = answer * i;
    }
    return answer;
}

console.log(findFactorialIterative(5));