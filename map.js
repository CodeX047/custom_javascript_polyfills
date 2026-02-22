Array.prototype.myMap = function (fn) {
  let arr = [];
  for (let i = 0; i < this.length; i++) {
    arr.push(fn(this[i]));
  }
  return arr;
};

let nums = [1, 2, 3, 4, 5].myMap((arr) => arr * 2);

console.log(nums)
