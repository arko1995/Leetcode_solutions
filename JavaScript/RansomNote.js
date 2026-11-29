const canConstruct = function (ransomNote, magazine) {
  const need = new Map();

  for (let i = 0; i < ransomNote.length; i++) {
    need.set(ransomNote[i], (need.get(ransomNote[i]) || 0) + 1);
  }

  for (let i = 0; i < magazine.length; i++) {
    if (need.has(magazine[i])) {
      need.set(magazine[i], need.get(magazine[i]) - 1);
    }
  }

  for (let obj of [...need.values()]) {
    if (obj > 0) return false;
  }

  return true;
};

canConstruct("aa", "ab");
