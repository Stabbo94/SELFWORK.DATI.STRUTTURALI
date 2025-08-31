// Array dell'esercizio
let array_1 = [
  ['un', 'per', 'incatenarli.'],
  ['Anello', 'trovarli,'],
  ['ghermirli', 'e'],
  ['gondor', 'mark'],
];

let array_2 = [
  [['trovarli,']],
  ['tu,', 'sciocchi'],
  ['tu,', 'sciocchi', ['padron', 'Sauron']],
  ['nel', ['fuggite', 'gandalf']],
  [['domarli,', 'passare'], 'buio']
];


//Elaborazione esercizio
array_2.reverse();
console.log(array_1);

//Testo finale da stampare;
console.log(`${array_1[0][0]} ${array_1[1][0]} ${array_1[0][1]} ${array_2[0][0][0]} ${array_1[0][0]} ${array_1[1][0]} ${array_1[0][1]} ${array_1[1][1]} ${array_1[0][0]} ${array_1[1][0]} ${array_1[0][1]} ${array_1[2][0]} ${array_1[2][1]} ${array_2[1][0]} ${array_2[0][1]} ${array_1[0][2]}`);






