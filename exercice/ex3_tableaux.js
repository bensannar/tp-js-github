let notes = [12, 8, 15, 10, 7];

let somme = 0;
let max = notes[0];
let compteurAdmis = 0;

for (let i = 0; i < notes.length; i++) {

    somme += notes[i];

    if (notes[i] > max) {
        max = notes[i];
    }

    if (notes[i] >= 10) {
        compteurAdmis++;
    }
}

let moyenne = somme / notes.length;

console.log("Résumé des notes :");
console.log("Moyenne :", moyenne);
console.log("Meilleure note :", max);
console.log("Nombre de notes ≥ 10 :", compteurAdmis);
