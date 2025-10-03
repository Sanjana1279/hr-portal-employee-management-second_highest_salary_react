/**
* Return the second highest distinct number from an array of numbers.
* - If there are fewer than 2 distinct numeric values, return null.
* - Non-numeric and NaN values are ignored.
*/
export function getSecondHighest(values) {
if (!Array.isArray(values)) return null


const nums = values
.map(v => Number(v))
.filter(v => !Number.isNaN(v))


// unique set
const uniq = Array.from(new Set(nums))


if (uniq.length < 2) return null


uniq.sort((a, b) => b - a) // descending


return uniq[1]
}