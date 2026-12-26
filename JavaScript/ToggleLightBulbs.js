const toggleLightBulbs = function (bulbs) {
  const totalBulbs = Array(100).fill("off");

  for (const bulb of bulbs) {
    totalBulbs[bulb - 1] = totalBulbs[bulb - 1] === "off" ? "on" : "off";
  }

  let ans = [];

  for (let i = 0; i < totalBulbs.length; i++) {
    if (totalBulbs[i] == "on") {
      ans.push(i + 1);
    }
  }

  return ans;
};

console.log(toggleLightBulbs([100, 100])``);
