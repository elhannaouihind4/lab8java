const unique = arr => [...new Set(arr)];
const nombres = [1, 2, 2, 3, 4, 4, 5, 5, 5];
console.log(unique(nombres)); 
console.log(unique([10, 10, 20, 30, 30, 40])); 

const groupBy = (arr, key) => arr.reduce((acc, x) => ((acc[x[key]] ||= []).push(x), acc), {});
const personnes = [
  { nom: "Alice", age: 30, ville: "Paris" },
  { nom: "Bob", age: 25, ville: "Lyon" },
  { nom: "Charlie", age: 30, ville: "Paris" },
  { nom: "Diana", age: 25, ville: "Marseille" }
];
console.log(groupBy(personnes, "age"));
console.log(groupBy(personnes, "ville"));

const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);
const double = x => x * 2;
const increment = x => x + 1;
const carre = x => x * x;
const composer1 = compose(double, increment, carre);
console.log(composer1(3)); 
const composer2 = compose(increment, double, carre);
console.log(composer2(3));
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);
const pipeExample = pipe(carre, increment, double);
console.log(pipeExample(3)); 
const formatPrice = x => `$${x.toFixed(2)}`;
const applyTax = x => x * 1.2;
const applyDiscount = x => x * 0.9;
const calculateFinalPrice = compose(formatPrice, applyTax, applyDiscount);
console.log(calculateFinalPrice(100)); 
