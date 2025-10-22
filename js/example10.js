// Skapa en dictionary med bracket-notation. Samt en funktion som lägger till key och value till dictionary

const myDictionary = {};

function addKeyValuePairToMyDictionary(key, value) {
  myDictionary[key] = value;
}

addKeyValuePairToMyDictionary("school", "Chas Academy");
addKeyValuePairToMyDictionary("teacher", "Sandra Larsson");

console.log(myDictionary);
