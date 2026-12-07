const minimumBuckets = function (hamsters) {
  const n = hamsters.length;
  const arr = hamsters.split("");
  let count = 0;

  for (let i = 0; i < n; i++) {
    if (arr[i] !== "H") continue;
    if (arr[i - 1] === "B") continue;

    if (arr[i + 1] === ".") {
      arr[i + 1] = "B";
      count++;
    } else if (arr[i - 1] === ".") {
      arr[i - 1] = "B";
      count++;
    } else {
      return -1;
    }
  }

  return count;
};

console.log(minimumBuckets("H..H"));
