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

let primaParola = array_1[0][0].charAt(0).toUpperCase() + array_1[0][0].slice(1);

let frase = 
`${primaParola}
 ${array_1[1][0]}
 ${array_1[0][1]} 
 ${array_2[4][0][0]} 
 ${array_1[0][0]} 
 ${array_1[1][0]} 
 ${array_1[0][1]} 
 ${array_1[1][1]} 
 ${array_1[0][0]} 
 ${array_1[1][0]} 
 ${array_1[0][1]} 
 ${array_1[2][0]} 
 ${array_1[2][1]} 
 ${array_2[3][0]} 
 ${array_2[4][1]} 
 ${array_1[0][2]}`;

console.log(frase);
