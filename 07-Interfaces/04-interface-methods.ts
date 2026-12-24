// Interfaces with Methods

interface Person3 {
    firstName: string;
    lastName: string;
    age: number;
    sayHello(): void;
}

function greet(person: Person3) {
    console.log(`Hello, ${person.firstName} ${person.lastName}`);
    person.sayHello();
}

const victor: Person3 = {
    firstName: "Victor",
    lastName: "Doom",
    age: 32,
    sayHello() {
        console.log("Hi There");
    }
};

const thor: Person3 = {
    firstName: "Thor",
    lastName: "Avenger",
    age: 32,
    sayHello() {
        console.log("How are you?");
    }
};

greet(victor);
greet(thor);


// Interface with a method that accepts parameters

interface Song {
    songName: string;
    singerName: string;
    printSongInfo(songName: string, singerName: string): string;
}

const song1: Song = {
    songName: 'Jiwana Maya',
    singerName: 'Purna Rai',
    printSongInfo: (songName, singerName) => {
        return `Song: ${songName}, Singer: ${singerName}`;
    }
};

console.log(song1.printSongInfo("Jiwana Maya", "Purna Rai"));