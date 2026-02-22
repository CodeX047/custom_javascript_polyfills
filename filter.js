Array.prototype.myFilter = function (fn) {
  let arr = [];
  for (let i = 0; i < this.length; i++) {
    if (fn(this[i])) {
      arr.push(this[i]);
    }
  }
  return arr;
};

let nums = [1, 2, 3, 4, 5];
console.log(nums.myFilter((arr) => arr % 2 == 0));
