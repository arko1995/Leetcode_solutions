const minLights = function (lights) {
  const n = lights.length;

  const diff = new Array(n + 1).fill(0);

  for (let i = 0; i < n; i++) {
    let value = lights[i];
    if (value > 0) {
      let illuminateStart = Math.max(0, i - value);
      let illuminateEnd = Math.min(n - 1, i + value);

      diff[illuminateStart] += 1;
      diff[illuminateEnd + 1] -= 1;
    }
  }

  for (let i = 1; i < n; i++) {
    diff[i] += diff[i - 1];
  }

  let count = 0;

  for (let i = 0; i < n; i++) {
    if (diff[i] === 0) {
      count++;
      i += 2;
    }
  }

  return count;
};

console.log(minLights([0, 0, 0, 2, 0]));
