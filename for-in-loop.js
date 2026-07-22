const person = {
    name: "Amin",
    roll: 34,
    class: 10,
    status: "alive",
    "permanent address": "USA"
}

for (key in person) {
    console.log(key);
    console.log(person[key])
}