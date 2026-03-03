/*
 * Crea un programa que comprueba si los paréntesis, llaves y corchetes
 * de una expresión están equilibrados.
 * - Equilibrado significa que estos delimitadores se abren y cieran
 *   en orden y de forma correcta.
 * - Paréntesis, llaves y corchetes son igual de prioritarios.
 *   No hay uno más importante que otro.
 * - Expresión balanceada: { [ a * ( c + d ) ] - 5 }
 * - Expresión no balanceada: { a * ( c + d ) ] - 5 }
 */

    function isBalanced(expression) {
    const stack = [];
    const pairs = {
        ')': '(',
        '}': '{',
        ']': '['
    };

    for (let char of expression) {
        if (char === '(' || char === '{' || char === '[') {
        stack.push(char);
        }

        if (char === ')' || char === '}' || char === ']') {
        if (stack.length === 0) return false;

        const last = stack.pop();

        if (last !== pairs[char]) {
            return false;
        }
        }
    }

    return stack.length === 0;
    }

    const exp1 = "{ [ a * ( c + d ) ] - 5 }";
    const exp2 = "{ a * ( c + d ) ] - 5 }";

    console.log(isBalanced(exp1)); 
    console.log(isBalanced(exp2));