function combineIntervals(intervals, maxGap) {
  if (!intervals || intervals.length === 0) {
    return [];
  }

  let sortedIntervals = [...intervals].sort((a, b) => a[0] - b[0]);

  let result = [];
  let start = sortedIntervals[0][0];
  let end = sortedIntervals[0][1];

  for (let i = 1; i < sortedIntervals.length; i++) {
    let [nextStart, nextEnd] = sortedIntervals[i];

    if (nextStart <= end + maxGap) {
      end = Math.max(end, nextEnd);
    } else {
      result.push([start, end]);
      start = nextStart;
      end = nextEnd;
    }
  }

  result.push([start, end]);
  return result;
}

module.exports = { combineIntervals };