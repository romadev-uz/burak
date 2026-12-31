console.log("Welcome to MITASK\n");

// Task Q

/*
Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, 
objectning biror bir propertysiga mos kelsa, 'true', 
aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda
*/

function hasProperty(obj: object, str: string) {
  for (let key in obj) {
    if (key === str) return true;
  }
  return false;
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));

/* in operator haqida

in — bu JavaScript va TypeScriptda object ichida ma'lum key mavjudligini tekshiradigan operator

masalani shunchaki 1ta return bilan yechsa bo'ladi:
     return str in obj 
     
   bu xolatda str qiymatni obj objecti keylaridan qidirib 
   bir xil mosligini tekshirib true yoki false qiymat qaytaradi
*/

// Task Q done

//
//
//
//
//

// Task P

/*
Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]
*/

// function objectToArray(obj: object) {
//   return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));

/*
Qisqacha yangi method haqida:
Object.entries() objectdagi har bir key va value juftligi uchun 
avtomatik ravishda alohida array yaratadi va ularni bitta umumiy array ichiga joylaydi.

UMUMAN OLGANDA FUNCTIONNI SHUNDAY QISQARTIRSA BO'LADI:

function objectToArray(obj: object) {
  return Object.entries(obj);
}
*/

// Task P done

//
//
//
//
//

// Task O

/*
Shunday function yozing va u har xil 
qiymatlardan iborat array qabul qilsin.

Va array ichidagi sonlar yig'indisini hisoblab
chiqgan javobni qaytarsin.

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina 
ikkita yagona son mavjud bular 10 hamda 35

Qolganlari nested bo'lib yoki type'lari number emas.
*/

// function calculateSumOfNumbers(arr: any[]) {
//   return arr.reduce((value, num) => {
//     return typeof num === "number" ? value + num : value;
//   }, 0);
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
// console.log(calculateSumOfNumbers(["7", 10, "10", { son: 10 }, true, 35]));
// console.log(calculateSumOfNumbers([10, "10", [34764], { son: 10 }, true, 3]));

// Task O done

//
//
//
//
//

/* Project Standarts:
  - Logging Standarts
  - Naming Standarts
        function, method, variable => CAMEL    
        class => PASCAL                   
        folder, file => KEBAB          
        css => SNAKE                          
  - Error handling
    
*/

/*
  Traditional Api
  Rest Api
  GraphQL Api
  ...
*/

//
//
//
//
//

// Task N

/*
Shunday function yozing, u string qabul qilsin
va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham
bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;
*/

// function palindromCheck(str: string) {
//   return str.toLowerCase() === str.toLowerCase().split("").reverse().join("")
//     ? true
//     : false;
// }

// console.log(palindromCheck("dad"));
// console.log(palindromCheck("son"));
// console.log(palindromCheck("mom"));
// console.log(palindromCheck("Moom"));

// Task N done

//
//
//
//
//

// Task M

/*
Shunday function yozing, u raqamlardan tashkil topgan
array qabul qilsin va array ichidagi har bir raqam uchun
raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan
object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.

MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
*/

// function getSquareNumbers(arr: number[]) {
//   const newArr: object[] = [];

//   type NumberTypes = {
//     number: number;
//     square: number;
//   };

//   for (const num of arr) {
//     newArr.push({ number: num, square: num * num });
//   }

//   return newArr;
// }

// console.log(getSquareNumbers([1, 2, 3]));

// Task M done

//
//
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
