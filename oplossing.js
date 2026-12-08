// Math.floor(Math.random() * 6) + 1;

// OEF 1
for (i = 0; i < 5; i++) {
console.log(i);
}

for (i = 0; i < 10; i++) {
    if (i %2 === 0) {   
    }
    console.log("Dit getal is even");
}

for (i = 3; i < 7; i++) {
console.log(i);
}

for (i = 8; i < 11; i++) {
console.log(i);
}


// OEF 2
let afteller = 20

for (i = 1; i <= 20; i++) {
    if (afteller > 0) afteller--; { 
    if (afteller %2 !== 0) {
        console.log("Nog " + afteller + "seconden");
        
    }
    }
}

// OEF 3

let getallen = [10,9,5,8,4,2,3,6,8]
let eindresultaat = 0


for (i= 0; i < getallen.length; i++) {
    if (getallen[i] %2 === 0) {
   eindresultaat = getallen[i] + getallen[i]}
   console.log(eindresultaat);
}


// OEF 4

let aantalWorpen = 0
let onevenGetallen = 0


do {worp = Math.floor(Math.random() * 10) + 1;
} while (worp %2 !== 0);
aantalWorpen = worp.length

console.log("Het heeft er " + aantalWorpen + " erover gedaan");


// OEF 5

let budget = 240

let prijs = [120, 10,16,70,100,20,17]

let producten = ["rolschaatsen", "zak snoep",
"party-gadgets","koptelefoon","draadloze speaker",
"micro","1 pizza"]

for (i = 0; i < prijs.length; i++) {
if (prijs[i] <= budget) {
    console.log("Hij kan het kopen " + producten[i]);
}

else {
    console.log("Hij kan het niet kopen " + producten[i]);
    
}
}

