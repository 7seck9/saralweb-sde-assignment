const { combineIntervals } = require('./mergeTimeRanges');

const tests = [
  {
    name: 'test Case 1',
    intervals: [
      [1000, 2000],
      [2500, 4000],
      [3900, 4100],
      [8000, 9000],
      [9050, 9500],
    ],
    maxGap: 200,
  },
  {
    name: 'test Case 2',
    intervals: [
      [0, 10],
      [15, 20],
      [25, 30],
    ],
    maxGap: 4,
  },
  {
    name: 'test Case 3',
    intervals: [
      [0, 10],
      [12, 15],
      [17, 25],
      [27, 35],
    ],
    maxGap: 3,
  },
];

for (let test of tests) {
  console.log(`\n--- ${test.name} ---`);
  console.log(combineIntervals(test.intervals, test.maxGap));
}