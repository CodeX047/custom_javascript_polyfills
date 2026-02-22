String.prototype.myChatAt = function (idx) {
  idx = Number(idx);

  if (idx < 0 || idx >= this.length) {
    return "";
  }

  return this[idx];
};

let myName = "Vishal";
console.log(myName.myChatAt(5));
