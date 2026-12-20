console.log("Welcome to MITASK\n");

// Task L

/*
Shunday function yozing, u string qabul qilsin va string ichidagi
hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan
stringni qaytarsin.

MASALAN: reverseSentence("we like coding!") return "ew ekil !gnidoc";
*/

function reverseSentence(text: string) {
  let reversed = [];
  for (let str of text.split(" ")) {
    reversed.push(str.split("").reverse());
  }
  return reversed.join(" ").replace(/\,/g, "");
}

console.log(reverseSentence("we like coding!")); // ew ekil !gnidoc

// Task L done
