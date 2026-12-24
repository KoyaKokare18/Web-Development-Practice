const word= "programming" ;
const frequency = {};

for (const character of word) {
    if(frequency[character]=== undefined) {
        frequency[character]=1 ;
    } else {
        frequency[character]++ ;
    }
}
console.log(frequency)