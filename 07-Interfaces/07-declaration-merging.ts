// Declaration Merging

// Original Interface
interface Car {
    brand: string;
    start(): void;
}

// Same interface name gets merged
interface Car {
    model: string;
    stop(): void;
}

const myCarNew: Car = {
    brand: 'BMW',
    model: "M3",

    start() {
        console.log("Start");
    },

    stop() {
        console.log("Stop");
    }
};

myCarNew.start();
myCarNew.stop();

console.log(myCarNew.brand);