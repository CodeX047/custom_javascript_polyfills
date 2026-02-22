Array.prototype.myForEach = function (fn) {
  for (let i = 0; i < this.length; i++) {
    fn(this[i]);
  }
};

let nums = [1, 2, 3, 4, 5];

nums.myForEach((arr) => console.log(arr));
