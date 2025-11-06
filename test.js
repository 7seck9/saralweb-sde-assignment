const moduleFile = require('./mergeTimeRanges');

const test1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
console.log(moduleFile.mergeTimeRanges(test1, 200));

const test2 = [
  [0, 10],
  [15, 20],
  [25, 30]
];
console.log(moduleFile.mergeTimeRanges(test2, 4));

const test3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
console.log(moduleFile.mergeTimeRanges(test3, 3));
