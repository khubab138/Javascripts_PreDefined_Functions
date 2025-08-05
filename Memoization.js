let sum = 0;
const calc = (n) => {
  for (let i = 0; i <= n; i++) {
    sum += 1;
  }
  return sum;
};

const memoize = (func) => {
  let cache = {};
  return function (...args) {
    let n = args[0];
    if (n in cache) {
      console.log("cache Result");
      return cache[n];
    } else {
      console.log("Calculating first Time");
      let result = func(n);
      cache[n] = result;
      return result;
    }
  };
};

console.time();

const eff = memoize(calc);

console.timeEnd();
