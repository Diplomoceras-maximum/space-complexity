// ##################################################
// What is space complexity?
// ##################################################

// Space complexity can be considered to be the total space used by
// an algorithm relative to the size of the input.
// Measuring space complexity considers the space used by the algorithm
// input and auxiliary space.

// Auxiliary space is the extra space used by the algorithm.
// These include things like temporary variables created during the
// execution of the variable.
// They will not have a lasting impact on the memory space but during
// the execution of the algorithm will need to be considered.

// Space complexity therefore can be considered the total amount of
// working memory the algorithm needs.

// ##################################################
// The importance of considering space complexity
// ##################################################

// Space complexity isnt considered all that important.

// Memory is generally pretty cheap compared to processing power,
// and therefore space constraints are easier to get around by using
// more RAM.

// Additionally, most algorithms will only deal with very manageable
// input sizes, and therefore space doesnt really become a problem.

// Programs are much more often to have time issues over space issues.

// However, memory will usually have a fixed amount, meaning it cannot
// be increased easily, so unlike time complexity you cannot just wait
// for the result, if you dont have enough space it will not work.

// ##################################################
// Measuring space complexity
// ##################################################

// Space complexity is measured in the same way a time complexity,
// such as Big O.

// The difference is you need to think about how the algorithm is
// utilising memory rather than time.

// Space complexity is measured the same by considering all steps
// including any constants, and then the constants are dropped when
// applying Big O notation to the algorithm.

// For example, if there is an algorithm that uses memory in Linear
// Complexity as the input change, and creates 3 temporary variables.
// The complexity of the aglorithm is O(N) + 3 auxiliary variables.

// Because those 3 variables are the same no matter the input size,
// they are not considered when measuring the space complexity.
// Therefore the complexity would be O(N)

// The most common Big O Notations are:
// O(1) - Constant Complexity
// O(log N) - Logarithmic Complexity
// O(N) - Linear Complexity
// O(N log N) - N x log N Complexity
// O(n²) - Quadratic Complexity
// O(n³) - Cubic Complexity
// O(2ⁿ) - Exponential Complexity
// O(N!) - Factorial Complexity

// Examples:

// #########################
// O(1) - Constant complexity
// #########################

function multiply(num1, num2) {
  return num1 * num2;
}

// In this example, no matter the arguments for the function, only a
// single value is created. As it doesnt change, the space complexity
// is O(1)

// #########################
// O(N) - Linear complexity
// #########################

function sumArr(arr) {
  const copyArr = arr.slice();
  let sum = 0;
  copyArr.forEach((number) => {
    sum += number;
  });
  return sum;
}

// Above there is a method which accepts an array. Within, theres two
// variables. One called sum and the other copyArr which holds a copy
// of the array passed in. Then there is a forEach loop that iterates
// over the array. The amount of space that this algorithm takes
// depends on the array that is passed to it. It could be 3 elements
// in the array or 300. When the array length is unknown,
// it is refered to as N, so we have N + 1 variable called sum. We
// know that we drop constants with Big O, so we are left with N,
// or O(N) for its Big O notation.

// Most data structures will have a space complexity of O(N).
// Meaning when you increase the number of items in the structure,
// it increase the space that structure occupies in a linear way.
