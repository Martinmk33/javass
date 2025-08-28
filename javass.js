// 🔤 Fonctions de manipulation de chaîne

// Inverser une chaîne
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Compter les caractères
function countCharacters(str) {
    return str.length;
}

// Capitaliser la première lettre de chaque mot
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// 🔢 Fonctions sur les tableaux (matrices)

// Trouver la valeur maximale
function findMax(array) {
    return Math.max(...array);
}

// Trouver la valeur minimale
function findMin(array) {
    return Math.min(...array);
}

// Calculer la somme des éléments
function sumArray(array) {
    return array.reduce((acc, val) => acc + val, 0);
}

// Filtrer les éléments selon une condition (par exemple : > 10)
function filterArray(array, conditionFn) {
    return array.filter(conditionFn);
}

// ➗ Fonctions mathématiques

// Calculer la factorielle
function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

// Vérifier si un nombre est premier
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Générer la suite de Fibonacci jusqu'à n termes
function fibonacci(n) {
    const sequence = [];
    for (let i = 0; i < n; i++) {
        if (i === 0) sequence.push(0);
        else if (i === 1) sequence.push(1);
        else sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}

// ✅ Tests (affichage dans la console)

console.log("Reverse String:", reverseString("bonjour"));                 // ruojnob
console.log("Count Characters:", countCharacters("salut"));              // 5
console.log("Capitalize Words:", capitalizeWords("bonjour tout le monde")); // Bonjour Tout Le Monde

const tableau = [3, 7, 1, 9, 15, 22];
console.log("Find Max:", findMax(tableau));                              // 22
console.log("Find Min:", findMin(tableau));                              // 1
console.log("Sum of Array:", sumArray(tableau));                         // 57
console.log("Filter Array (>10):", filterArray(tableau, x => x > 10));  // [15, 22]

console.log("Factorial (5):", factorial(5));                             // 120
console.log("Is Prime (7):", isPrime(7));                                // true
console.log("Fibonacci (6):", fibonacci(6));                             // [0, 1, 1, 2, 3, 5]
