//slice, split, join:

const sentence = "I am a programmer";


//slice- returns characters from start index upto end.
console.log(sentence.slice(1, 4))


//split & join are the bridge between string-array. 

//split- turns string into array
const makeSArray=sentence.split(" ");
console.log(makeSArray);

//join- turns array into string
console.log(makeSArray.join(' '))