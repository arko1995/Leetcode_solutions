const wordPattern = function (pattern, s) {
  const charToWord = new Map();
  const wordToChar = new Map();
  const words = s.split(" ");

  if (words.length !== pattern.length) return false;

  for (let i = 0; i < pattern.length; i++) {
    if (charToWord.has(pattern[i]) && charToWord.get(pattern[i]) !== words[i]) {
      return false;
    }
    charToWord.set(pattern[i], words[i]);
  }

  for (let i = 0; i < words.length; i++) {
    if (wordToChar.has(words[i]) && wordToChar.get(words[i]) !== pattern[i]) {
      return false;
    }
    wordToChar.set(words[i], pattern[i]);
  }

  return true;
};

wordPattern("abba", "dog cat cat dog");
