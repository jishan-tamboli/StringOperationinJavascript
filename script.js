const inputParaElement = document.getElementById("inputPara");
const resultElemt = document.getElementById("result");

function toCapitalize(){
    let text = inputParaElement.value;
    resultElemt.textContent = text.toUpperCase();
}

function toSmallCase(){
    let text = inputParaElement.value;
    resultElemt.textContent = text.toLowerCase();
}
function titlecase() {
    let words = inputParaElement.value.split(" ");

    words = words.map(word =>
        word.length > 0
            ? word[0].toUpperCase() + word.slice(1)
            : word
    );

    resultElemt.textContent = words.join(" ");
}

function countSpaces(){
    let words = inputParaElement.value;
    let count =0;
    for (let i = 0; i < words.length; i++) {
        if (words[i] == " ") {
            count++;
        }
    }
    resultElemt.textContent = count;
}

function replaceSpaceWithHyphen(){
    let string = inputParaElement.value
    let newString = string.replaceAll(" " , "-");
    resultElemt.textContent=newString
}

function countLines(){
    let checkString = inputParaElement.value
    let  count =0;

    for (let i = 0; i < checkString.length; i++) {
        if (checkString[i] == "\n") {
            count++;
        }
        
    }
    resultElemt.textContent= count;

}

function countVowels(){
    let checkVowels = inputParaElement.value
    let count =0;
    for (let i = 0; i < checkVowels.length; i++) {
        if ("aeiou".includes(checkVowels[i].toLowerCase())) {
            count++;
        }
        
    }
    resultElemt.textContent=count
}
function countConsonents(){
    let checkConso = inputParaElement.value
    let count =0;
    for (let i = 0; i < checkConso.length; i++) {
        let char = checkConso[i].toLowerCase();
        
        if (char>="a" && char<="z" && !"aeiou".includes(char)) {
            count++;
        }
    }
    resultElemt.textContent = count;
}

function reverseTheString(){
    let string = inputParaElement.value
    let revString="";

    for (let i = string.length-1; i >=0; i--) {
        revString=revString+string[i];
        
    }

    resultElemt.textContent = revString;
}

function checkPalindrom(){
    let string = inputParaElement.value
    let revString =""
    for (let i =string.length-1 ; i >=0; i--) {
        revString+=string[i];
        
    }
    if (string==revString) {
        resultElemt.textContent="palindrom"
    }else{
        resultElemt.textContent="Not a Palindrom"
    }
}

function sortTheString() {
    let text = inputParaElement.value;
    let characters = text.split("");
    characters.sort();

    resultElemt.textContent = characters.join("");
}

function ReverseStrNotWord() {
    let text = inputParaElement.value;

    let words = text.split(" ");
    words.reverse();

    resultElemt.textContent = words.join(" ");
}