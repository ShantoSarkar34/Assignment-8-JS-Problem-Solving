//  Problem 1: Reverse a String
function reverseString(val) {
  return val.split("").reverse().join("");
}
console.log(reverseString("hello world"));


// Problem 2: Count Vowels in a String
function countVowels(str) {
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let chr of str) {
    if (vowels.includes(chr)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("ami ar amar dui chok"));


// Problem 3: Check for Palindrome
function isPalindrome(val) {
  let reverse = val.split("").reverse().join("");
  return reverse === val;
}
console.log(isPalindrome("level"));


// Problem 4: Find the Maximum Number
function handleNumber(val) {
  let number = val[0];
  for (let char of val) {
    if (char > number) {
      number = char;
    }
  }
  return number;
}
console.log(handleNumber([5, 8, 21, 20, 45]));


// Problem 5: Remove Duplicates from an Array
function handleRemoveDuplicate(val) {
  return val.filter((res, idx) => val.indexOf(res) === idx);
}
console.log(handleRemoveDuplicate([10, 20, 20, 30, 40, 40]));


// Problem 6: Sum of All Numbers in an Array
function sumAllNumber(arr) {
  let numbers = 0;
  for (let num of arr) {
    numbers += num;
  }
  return numbers;
}
console.log(sumAllNumber([9, 6, 8]));


// Problem 7: Find Even Numbers in an Array
function handleEvenNumber(val) {
  let numbers = [];
  for (let num of val) {
    if (num % 2 === 0) {
      numbers.push(num);
    }
  }
  return numbers;
}
console.log(handleEvenNumber([1, 2, 3, 4, 5, 6]));


// Problem 8: Capitalize First Letter of Each Word
function capitalizeLetter(val) {
  let words = val.split(" ");
  let letter = [];
  for (let word of words) {
    letter.push(word.charAt(0).toUpperCase() + word.slice(1));
  }
  return letter.join(" ");
}
console.log(capitalizeLetter("hello world"));


// Problem 9: Find the Factorial of a Number
function factorial(val) {
  let number = 1;
  for (let i = 1; i <= val; i++) {
    number *= i;
  }
  return number;
}
console.log(factorial(5));


// Problem 10: PingPong Challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
pingPong();
