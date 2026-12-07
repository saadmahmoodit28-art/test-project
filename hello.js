/**
 * Returns a greeting message for the given name.
 * @param {string} [name="World"]
 * @returns {string}
 */
function greet(name = "World") {
  const target = name.trim() || "World";
  return `Hello, ${target}!`;
}

if (require.main === module) {
  const nameArg = process.argv.slice(2).join(" ");
  console.log(greet(nameArg));
}

module.exports = { greet };
