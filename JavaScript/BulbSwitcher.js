const bulbSwitch = function (n) {
  const arr = Array(n).fill("off");

  let i = 1;

  while (i <= n) {
    for (let j = i - 1; j < n; j += i) {
      arr[j] = arr[j] === "off" ? "on" : "off";
    }
    i++;
  }

  let count = 0;

  for (let state of arr) {
    if (state === "on") count++;
  }

  return count;
};

console.log(bulbSwitch(2));
