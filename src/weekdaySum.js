function solution(D) {
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const MAP = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const res = {};
  DAYS.forEach(d => res[d] = null);

  // Step 1: sum values per weekday
  for (const date in D) {
    const day = MAP[new Date(date).getDay()];
    res[day] = (res[day] ?? 0) + D[date];
  }

  let i = 0;
  while (i < 7) {
    if (res[DAYS[i]] !== null) {
      i++;
      continue;
    }

    let start = i;
    while (i < 7 && res[DAYS[i]] === null) i++;
    let end = i - 1;

    let left = start - 1;
    let right = i;

    // ✅ Boundary-touching block → mean of Mon & Sun
    if (left < 0 || right >= 6) {
      const mean = Math.round((res.Mon + res.Sun) / 2);
      for (let k = start; k <= end; k++) {
        res[DAYS[k]] = mean;
      }
    } 
    // ✅ Normal case → linear interpolation
    else {
      const leftVal = res[DAYS[left]];
      const rightVal = res[DAYS[right]];
      const gap = right - left;

      for (let k = 1; k < gap; k++) {
        res[DAYS[left + k]] = Math.round(
          leftVal + ((rightVal - leftVal) * k) / gap
        );
      }
    }
  }

  return res;
}

module.exports = { solution };
