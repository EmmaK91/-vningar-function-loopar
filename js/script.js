/* 1: skriv en funktion som returnerar en rektangels area: */

function rectangleArea(width, height) {
  return width * height;
}

let width = 100;
let height = 200;

let area = rectangleArea(width, height);
console.log("Rektangelns area är:", area);


/* 2: skriv en funktion som kontrollerar om en sträng är tom: */
function emptyString() {
    return str ==="";
}

let str = "";
let isEmpty = emptyString(str);
console.log("Strängen är tom:", isEmpty);


/* 3: skriv en funktion som kontrollerar om ett nummer är positivt eller negativt: */
function positiveNumber(num) {
    if (num > 0){
        return "positivt";
    } else {
        return "negativt";
    }
}

let num = 100;
let checkNum = positiveNumber(num);
console.log("Talet är:", checkNum);

/* 4: Skriv en funktion som kontrollerar summan av ett factorialt tal :
/* En factorial är en matematisk operation där du multiplicerar det givna talet med alla positiva heltal mindre än det.

Med andra ord.

let a = n × ( n − 1 ) × … × 2 × 1;
ett exempel är

// 5!
let summa = 5 * 4 * 3 * 2 * 1; */


/* 5: Gör ett program som tar emot tre stycken numeriska värden. Programmet ska utvärdera vilket tal som är störst och skriva ut det. */

function largestNumber(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }       
}

let a = 100;
let b = -200;
let c = 500;

let largest = largestNumber(a, b, c);
console.log("Det största talet är:", largest);

/* 6: kolla om en sträng

Inkluderar ett visst ord Gör ett program som tar en mening som argument och kollar om den innehåller

javaScript */

function containsWord(sentence, word) {
    return sentence.includes(word);
}

let sentence = "Jag förstår ingenting i javaScript.";
let word = "javaScript";
let hasWord = containsWord(sentence, word);
console.log("Meningen innehåller 'javaScript':", hasWord);

/* 7: Temperatur

Gör ett program som konverterar Celsius till Fahrenheit

Formel: (0°C × 9/5) + 32 = 32°F */

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}   

let celsius= 25;
let fahrenheit = celsiusToFahrenheit(celsius);
console.log(celsius + "°C är lika med " + fahrenheit + "°F");

/* 8: skriv en funktion som gör en grundläggande miniräknare av de 4 räknesätten:
let plus = 100;
let ganger = 200;
let minus = -300;
let delat = 600; */

function calculator(A, B, operator) {
    if (operator === "+") {
        return A + B;
    } else if (operator === "-") {
        return A - B;
    } else if (operator === "*") {
        return A * B;
    } else if (operator === "/") {
        return A / B;
    } else {
        return "Ogiltig operator";
    }
}
let A = 100;
let B = 200;    
let C = 300;
let D = 600;

let plus = calculator(A, B, "+");
let minus = calculator(C, A, "-");
let ganger = calculator(A, B, "*");
let delatMed = calculator(D, B, "/");

console.log("Addition: ", plus);
console.log("Subtraktion: ", minus);
console.log("Multiplikation: ", ganger);
console.log("Division: ", delatMed);

/* 9: skriv en funktion som kontrollerar om ordet är en pallidrom : */

//palindrom, ord, tal, mening eller vers som läser
//samma bakåt eller framåt. Termen härstammar från grekiskan palin dromo ("springa tillbaka igen").
//Exempel på ordpalindromer inkluderar tex ( Engelska ord)“civic,” “madam,” “radar,”och “deified.”
/* 
-------------------------------------------


10: "Timmy och Sarah tror att de är förälskade, men runt där de bor kommer de bara att veta när de väljer varsin blomma. Om en av blommorna har ett jämnt antal blad och den andra har ett udda antal blad betyder det att de är förälskade.

Skriv en funktion som tar antalet blad på varje blomma som inmatning och returnerar true om de är förälskade och false om de inte är det.

let blomma1 = 300;
let blomma2 = 600; */

function inLove(blomma1, blomma2){
    return (blomma1 % 2 !== blomma2 % 2);
}
let blomma1 = 300;
let blomma2 = 600;

let love = inLove(blomma1, blomma2);
console.log("Är de förälskade?:", love);

