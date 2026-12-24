const sen ="Puneeth Acharya"
const text = sen.toLowerCase();
let vowels = 0;
let consonants = 0;

for (let i=0; i<text.length; i++)
{
    const chart = text[i];
    if (chart>="a" && chart<="z")
    {
        if("aeiou".includes(chart)){
            vowels++;
        }
        else
        {
            consonants++;
        }
            
    
    }
}
console.log("Vowels ",vowels)
console.log("consonants ",consonants)