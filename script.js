const arr = [0, 1, 2, 3, 4, 5];

console.log(arr[1]);

//  Array Methods

// PUSH()

arr.push(6);
arr.push(7);

console.log(arr);
// PUSH value add karta hai array me

// POP()

arr.pop();
console.log(arr);

// POP array ke last value ko remove kar data hai

// unshift()

arr.unshift(-1);
console.log(arr);

// Unshift array ke starting me value add kar deta hai

// Shift()

arr.shift();
console.log(arr);

// Shift array ke starting ke value ko remove kar deta hai

// INCLUDE()

console.log(arr.includes(10));

// Includes array me check karta hai ki di hui value hai ya nhi

// Index()

console.log(arr.indexOf(5));

// ye array ke andar di hui value ka position btata hai ki value ki index par hai

// JOIN()

console.log(arr.join());

// JOIN() array ko string me convert kar deta hai with comma seprated , aur array se bahar nikal deta hai

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Slice()

const newArr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const arrOne = newArr.slice(1, 4);
console.log("A", arrOne);

// slice() array me se value ki copy la kar deta hai , for ex ====> [1, 2, 3, 4, 5, 6, 7, 8, 9] me se ye sirf [2,3,4] hi la kar dega aur 4th wala count nhi karta hai mtlb ki 1,2,3 me ye sirf 1 aur 2 tak hi value leta hai , aur baaki ka value same rahega.

// Splice()

const anotherArr = [9, 8, 7, 6, 5, 4, 3, 2, 1];
const arrTwo = anotherArr.splice(1, 5);
console.log("B", arrTwo);
console.log(anotherArr);

// splice() me value hi nikal jaati hai array se mtlb ki [9, 8, 7, 6, 5, 4, 3, 2, 1] ye diya gya hi ab mene isme ye likha splice(1, 5) to ye 8 se 4 tak ki value ko nikal dega aur bacha hua value usme rahne dega .

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
