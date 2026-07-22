//includes: checks whether a character exists. 
const sentence = "I am a programmer";
const sentence2 = "Good Luck"

if (sentence.includes("programmer")) {
    console.log("Great!")
}

//startsWith, endsWith:

if (sentence.startsWith("I")) {
    console.log("Green")
}

if (sentence.endsWith("r")) {
    console.log("white")
}

//concat: joins 2 string
console.log(sentence.concat(' ', sentence2))

//slice- returns characters from start index upto end.

//split & join are the bridge between string-array. 
//split- turns array into string
//join- turns array into string