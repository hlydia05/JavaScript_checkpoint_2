//string manipulation

function ReverseString(str) {
  return str.split("").reverse().join("");
}

console.log(ReverseString("Hello, this is a test"));

function CharCount (str){
  return str.replace(/\s+/g, ' ').trim().length;
}

console.log(CharCount("   HELLO! this     is the second test"));

function FirstLettersCap(str){
  return str.replace(/(^\w|\s\w)/g, char => char.toUpperCase());
}

console.log(FirstLettersCap("hello! this     is the third   test"));

//arrays

function MaxMin(arr){
  let max = arr[0], min = arr[0];
  for(var elem of arr){
    if(elem > max) max = elem;
    if(elem<min) min = elem;
  }

  console.log(`maximum number is: ${max}, minimum number is: ${min}`);
}

MaxMin([22,2,8,5,4,6,10,6,30]);

function Sum(arr){
  let sum = 0;
  for(var elem of arr){
    sum += elem;
  }

  return sum;
}

console.log(Sum([2,8,4,6,10,6,30]));

function FilterArray(arr){
    return arr.filter(elem => elem <= 5); //returns elements smaller or equal 5
}

console.log(FilterArray([22,2,8,5,4,6,10,6,30]));

// math

function Factorial(num){
    if(num == 0 || num == 1) return 1;

    return num * Factorial(num-1);
}

console.log(Factorial(7));

function PrimeNumber(num){
    if(num==2) return true;
    for(let i=2; i<=Math.sqrt(num); i++){
        if(num % i ==0) return false;
    }
    return true;
}

console.log(PrimeNumber(8));

function Fibonacci(num){
    if(num == 0) return 0;
    if(num == 1) return 1;
    return Fibonacci(num-1) + Fibonacci(num-2);
}

console.log(Fibonacci(9));