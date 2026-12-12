// Entrypoint: the noodles review Derek's life choices. The 6 a.m. alarm is
// the third beat that flips the rating; the last line lets them believe him.
const review: string =
  "1 star: Derek boiled me at 2:47 a.m. and ate me over the sink still wearing his coat. 5 stars: he didn't text his ex, and set a 6 a.m. alarm called 'gym, actually.' We believe him nightly.";

const length: number = [...review].length;
console.log(review);
console.log(`${length} characters (limit 199)`);
if (length > 199) process.exit(1);
