export class Biodata{
    constructor(
        public name: string,
        public age: number,
        public email: string
    ){}

    getInfo(): string {
        return `Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`;
    }
}

export class Person extends Biodata {
    constructor(
        name: string,
        age: number,
        email: string,
        public address: string,
    ) {
        super(name, age, email);
    }

    getFullInfo(): string {
        return `${this.getInfo()}, Address: ${this.address}`;
    }
}