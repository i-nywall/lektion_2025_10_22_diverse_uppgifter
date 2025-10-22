// Lite överskurs
// 11. Skapa en funktion wordFrequencyCounter som tar in en text och returnerar ett objekt som innehåller vilka ord som förekommer och hur många.
// Output: { javascript: 2, is: 2, fun: 2, and: 1, learning: 1, even: 1, more: 1 }

const text = "JavaScript is fun, and learning JavaScript! is even more fun...";

function wordFrequencyCounter(text) {
  // Make lowercase for case insensitive comparison
  // I use match here to extract words from the text
  // better than split because it handles punctuation
  // I put some in the text above
  const words = text.toLowerCase().match(/\w+/g);

  const wordFrequency = {};
  words.forEach((word) => {
    // sets frequency of word to current frequency + 1
    // if word is not in wordFrequency then frequency is 0 (which gets 1 added to it)
    wordFrequency[word] = (wordFrequency[word] || 0) + 1;
  });
  return wordFrequency;
}

console.log(wordFrequencyCounter(text));
