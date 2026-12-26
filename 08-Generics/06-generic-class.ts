// Generic Box Class
class Box<T> {
    private content: T;

    constructor(initialContent: T) {
        this.content = initialContent;
    }

    getContent(): T {
        return this.content;
    }

    setContent(newContent: T): void {
        this.content = newContent;
    }
}

// String Box
const stringBox = new Box<string>("Hello, TypeScript");

console.log(stringBox.getContent());

stringBox.setContent("New Content Added");
console.log(stringBox.getContent());

// Number Box
const numberBox = new Box<number>(200);

console.log(numberBox.getContent());

numberBox.setContent(100);
console.log(numberBox.getContent());