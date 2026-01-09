// 1. numberCompare
function numberCompare(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        return undefined;
    }

    if (a >= b) {
        return "first";
    } else {
        return "second";
    }
}

// 2. lastElement
function lastElement(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return undefined;
    }

    return arr[arr.length - 1];
}

// 3. letterCount
function letterCount(str, char) {
    if (typeof str !== "string" || typeof char !== "string" || char.length !== 1) {
        return undefined;
    }

    let count = 0;

    for (let letter of str) {
        if (letter === char) {
            count++;
        }
    }

    return count;
}

// 4. wordMix
function wordMix(word) {
    if (typeof word !== "string") {
        return undefined;
    }

    if (word.length <= 2) {
        return word;
    }

    let middle = word.slice(1, -1).split("");

    // Shuffle middle characters
    for (let i = middle.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [middle[i], middle[j]] = [middle[j], middle[i]];
    }

    return word[0] + middle.join("") + word[word.length - 1];
}

// 5. isPalindrome
function isPalindrome(str) {
    if (typeof str !== "string") {
        return undefined;
    }

    let reversed = str.split("").reverse().join("");
    return str === reversed;
}
