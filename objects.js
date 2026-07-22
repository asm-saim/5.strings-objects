const info = {
    name: "Aysha",
    roll: 23,
    class: 10
}
console.log(info["roll"]);

// Dot Notation: ( to get, and update values)

const person = {
    name: "Amin",
    roll: 34,
    "permanent address": "USA"
}
console.log(person.roll);

person.roll = 334
console.log(person.roll);

//Bracket Notation: [""] useful when key name is separated or a variable   
//get value
console.log(person["permanent address"])

//set value
person["permanent address"] = "AUSTRALIA"
console.log(person["permanent address"])