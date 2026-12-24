let text="JavaScript Programming";
let vowels="aeiou";
let count=0;

for(let i =0; i< text.length;i++){
    let character =text[i].toLowerCase();

    if(vowels.includes(character)) {
        count++;
    }
}
console.log("Number of vowels:",count);