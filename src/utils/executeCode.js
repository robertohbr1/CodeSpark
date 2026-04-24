export const executeCode = (code, tests) => {
  const results = [];
  let passedAll = true;

  try {
    // Basic structural check - wrap the user code and evaluate it
    // We use a new Function to create an isolated scope for the code
    const userFunc = new Function(`
      ${code}
      return {
        runTest: (testInput) => {
          try {
            return eval(testInput);
          } catch (e) {
            return e.toString();
          }
        }
      };
    `)();

    for (const test of tests) {
      try {
        const actual = userFunc.runTest(test.input);
        const passed = String(actual) === String(test.expected);
        
        results.push({
          input: test.input,
          expected: test.expected,
          actual: actual,
          passed: passed
        });

        if (!passed) passedAll = false;
      } catch (err) {
        results.push({
          input: test.input,
          expected: test.expected,
          actual: err.toString(),
          passed: false
        });
        passedAll = false;
      }
    }

    return { results, passedAll, error: null };
  } catch (err) {
    return { results: [], passedAll: false, error: err.toString() };
  }
};
