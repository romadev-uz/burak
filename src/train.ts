console.log("Welcome to MITASK\n");

// Task M

/*
Shunday function yozing, u raqamlardan tashkil topgan
array qabul qilsin va array ichidagi har bir raqam uchun
raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan
object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.

MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
*/

function getSquareNumbers(arr: number[]) {
  const newArr: object[] = [];

  type NumberTypes = {
    number: number;
    square: number;
  };

  for (const num of arr) {
    const result: NumberTypes = { number: num, square: num * num };
    newArr.push(result);
  }

  return newArr;
}

console.log(getSquareNumbers([1, 2, 3]));

//
//
//

// Task L
/*
Shunday function yozing, u string qabul qilsin va string ichidagi
hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan
stringni qaytarsin.

MASALAN: reverseSentence("we like coding!") return "ew ekil !gnidoc";
*/

// function reverseSentence(text: string) {
//   let reversed = [];
//   for (let str of text.split(" ")) {
//     reversed.push(str.split("").reverse());
//   }
//   return reversed.join(" ").replace(/\,/g, "");
// }

// console.log(reverseSentence("we like coding!"));

// Task L done
