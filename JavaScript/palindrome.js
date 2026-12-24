const word="Never Odd Or Even";
const normalized =word.toLowerCase().replaceAll(" ","");
const reversed=normalized.split("").reverse().join("");


if(normalized === reversed) {
    console.log("it is a palindrome");
} else {
    console.log("it is not a palindrome")
}