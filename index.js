// Final: the alarm is the third beat; the last line lets the noodle believe him.
const review =
  "1 star: Derek boiled me at 2:47 a.m. and ate me over the sink still wearing his coat. 5 stars: he didn't text his ex, and set a 6 a.m. alarm called 'gym, actually.' We believe him nightly.";

console.log(review);
console.log(`${[...review].length} characters (limit 199)`);
if ([...review].length > 199) process.exit(1);
