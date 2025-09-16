//1
const greeter = (myArray, counter) => {
    const greetText = "hello";
    for (const name of myArray) {
        console.log(`${greetText} ${name}`);
    }
};

greeter(["Randy Savage", "Ric Flair", "Hulk Hogan"], 3);


//2
const capitalize2 = (str) => {  //capitalize is written as capitialize2, so I can run all the exercises at once
    const [first, ...rest] = str;
    return `${first.toUpperCase()}${rest.join('').toLowerCase()}`;
};

console.log(capitalize2("fooBar"));
console.log(capitalize2("nodeJs"));



//3
const capitalize = (str) => {
    const [first, ...rest] = str;
    return `${first.toUpperCase()}${rest.join('').toLowerCase()}`;
};

const colors = ["red", "green", "blue"];

const capitalizeColors = colors.map(color => capitalize(color));

console.log(capitalizeColors);


//4
const values = [1, 60, 34, 30, 20, 5];

const filterLessThan20 = values.filter(value => value < 20);

console.log(filterLessThan20);


//5
const array = [1, 2, 3, 4];

const calculateSum = array.reduce((acc, num) => acc + num, 0);
const calculateProduct = array.reduce((acc, num) => acc * num, 1);

console.log(calculateSum);     // 10
console.log(calculateProduct); // 24


//6
class Car {
    constructor(model, year) {
        this.model = model;
        this.year = year;
    }
    details() {
        return `Model: ${this.model} ${this.year}`;
    }
}

class Sedan extends Car {
    constructor(model, year, balance) {
        super(model, year);   // call parent constructor
        this.balance = balance;
    }
    info() {
        return `${this.model} has a balance of $${this.balance.toFixed(2)}`;
    }
}

const car2 = new Car("Pontiac Firebird", 1976);
console.log(car2.details());

const sedan = new Sedan("Volvo SD", 2018, 30000);
console.log(sedan.info());
