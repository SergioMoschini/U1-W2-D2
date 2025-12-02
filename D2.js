/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/

let x = window.prompt("inserisci un numero");
let y = window.prompt("inserisci un altro numero");
if (x > y) {
  console.log("Il numero piu grande è " + x);
} else if (y > x) {
  console.log("Il numero più grande è " + y);
} else {
  console.log("I due numeri sono uguali");
}
/* ESERCIZIO 2
  Scrivi un algoritmo che mostri "not equal" in console se un numero intero fornito è diverso da 5.
*/

x - window.prompt("Inserire un numero intero per l'esercizio 2");
if (x != 5) {
  console.log("not equal");
} else console.log("equal");

/* ESERCIZIO 3
  Scrivi un algoritmo che mostri "divisibile per 5" in console se un numero fornito è perfettamente divisibile per 5 (suggerimento: usa l'operatore modulo)
*/

x - window.prompt("Inserire un numero per l'esercizio 3");
if (x % 5 == 0) {
  console.log("divisibile per 5");
} else console.log("non divisibile per 5");

/* ESERCIZIO 4
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

x = window.prompt("Inserire un numero intero per l'esercizio 4");
y - window.prompt("Inserire un altro numero intero per l'esercizio 4");
if (x == 8 || y == 8) {
  console.log("Il valore di uno dei due numeri appena inserito è 8");
} else if (x + y == 8) {
  console.log("La somma dei due numeri è 8");
}
if (x > y) {
  if (x - y == 8) {
    console.log("La sottrazione dei due numeri è 8");
  }
} else if (y - x == 8) {
  console.log("La sottrazione dei due numeri è 8");
}
/* ESERCIZIO 5
  Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
  C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
  Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

let totalShoppingCart = window.prompt("Inserisci quanto stai spendendo per l'esercizio 5");
if (totalShoppingCart > 50) {
  console.log("Spedizione gratuita, il totale da pagare è solo " + totalShoppingCart);
} else {
  totalshoppingCart += 10;
  console.log("Il totale da pagare è: " + totalShoppingCart);
}
/* ESERCIZIO 6
  Stai lavorando su un sito di e-commerce. Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando come prima se le spedizioni sono gratuite oppure no e e calcolando il totale.
*/

totalShoppingCart = window.prompt("Inserisci quanto stai spendendo per l'esercizio 6");
totalShoppingCart = totalShoppingCart - totalShoppingCart * 0.2;
if (totalShoppingCart > 50) {
  console.log("Spedizione gratuita, il totale da pagare è solo " + totalshoppingCart);
} else {
  totalShoppingCart += 10;
  console.log("Il totale da pagare è: " + totalShoppingCart);
}
/* ESERCIZIO 7
  Crea tre variabili, e assegna un valore numerico a ciascuna di esse.
  Utilizzando un blocco condizionale, crea un algoritmo per ordinarle secondo il loro valore, dal più alto al più basso.
  Alla fine mostra il risultato in console.
*/

let a = window.prompt("inserisci il primo numero per l'esercizio 7");
let b = window.prompt("inserisci il secondo numero per l'esercizio 7");
let c = window.prompt("inserisci il terzo numero per l'esercizio 7");

if (a >= b && a >= c) {
  primo = a;
  if (b >= c) {
    secondo = b;
    terzo = c;
  } else {
    secondo = c;
    terzo = b;
  }
} else if (b >= a && b >= c) {
  primo = b;
  if (a >= c) {
    secondo = a;
    terzo = c;
  } else {
    secondo = c;
    terzo = a;
  }
} else {
  primo = c;
  if (a >= b) {
    secondo = a;
    terzo = b;
  } else {
    secondo = b;
    terzo = a;
  }
}
console.log("I numeri ordinati sono: " + primo + "," + secondo + "," + terzo);

/* ESERCIZIO 8
  Crea un algoritmo per verificare che un valore fornito sia un numero oppure no (suggerimento: cerca su un motore di ricerca "typeof").
*/

let input = window.prompt("Inserire qualsiasi valore per l'esercizio 8");
if (typeof parseInt(input) == "number") {
  console.log("Il valore inserito è un numero");
} else console.log("Il valore inserito non è un numero");

/* ESERCIZIO 9
  Crea un algoritmo per controllare se un numero fornito sia pari o dispari (suggerimento: cerca l'operatore modulo su un motore di ricerca)
*/

x = window.prompt("Inserire un numero per l'esercizio 9");
if (x % 2 == 0) {
  console.log("Il numero fornito è pari");
} else console.log("Il numero fornito è dispari");

/* ESERCIZIO 10
  Modifica la logica del seguente algoritmo in modo che mostri in console il messaggio corretto in ogni circostanza.*/

let val = 7;
if (val < 10 && val > 5) {
  console.log("Meno di 10");
} else if (val < 5) {
  console.log("Meno di 5");
} else {
  console.log("Uguale a 10 o maggiore");
}

/* ESERCIZIO 11
  Fornito il seguente oggetto, scrivi del codice per aggiungere una proprietà "city", il cui valore sarà "Toronto".
*/

const me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
};

me.city = "Toronto";
console.log(me.city);

/* ESERCIZIO 12
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere la proprietà "lastName".
*/
let Cognome = me.lastName;
delete me.lastName;
console.log("Il valore cancellato è " + Cognome);

/* ESERCIZIO 13
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere l'ultimo elemento della proprietà "skills".
*/
let competenze = me.skills[me.skills.length - 1];
me.skills.pop();
console.log("Il valore cancellato è " + competenze);

console.table(me);

/* ESERCIZIO 14
  Scrivi del codice per creare un array inizialmente vuoto. Riempilo successivamente con i numeri da 1 a 10.
*/

const array = [];

array.push(1);
array.push(2);
array.push(3);
array.push(4);
array.push(5);
array.push(6);
array.push(7);
array.push(8);
array.push(9);
array.push(10);
console.log("array", array);

/* ESERCIZIO 15
  Scrivi del codice per sostituire l'ultimo elemento dell'array, ovvero il valore 10, con il valore 100.
*/

array.pop();
array.push(100);
console.log("array", array);
