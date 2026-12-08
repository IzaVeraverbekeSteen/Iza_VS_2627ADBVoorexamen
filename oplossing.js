// Math.floor(Math.random() * 6) + 1;

// OEF 1
for (i = 0; i < 5; i++) {
console.log(i);
}

for (i = 0; i < 10; i++) {
    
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
}
console.log(eindresultaat);


// OEF 4

let worp = 0
let specialeGetallen = 0


do {worp = Math.floor(Math.random() * 10) + 1;

} while (worp);