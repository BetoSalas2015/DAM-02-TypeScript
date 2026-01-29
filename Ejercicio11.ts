function sumarTodos(...numeros: number[]): number {
    return numeros.reduce((total, num) => total + num, 0);
}

console.log(sumarTodos(1, 2, 3, 4, 5)); // Output: 15
console.log(sumarTodos(10, 20)); // Output: 30