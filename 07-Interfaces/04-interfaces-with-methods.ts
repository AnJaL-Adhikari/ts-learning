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


interface Song {
    songName: string,
    singerName: string,
    printSongInfo(songName: string, singerName: string): string
}

const song1: Song = {
    songName: 'Jiwana Maya',
    singerName: 'Purna Rai',
    printSongInfo: (songName, singerName) => {
        return `Song: ${songName}, Singer: ${singerName}`
    }
}

console.log(song1.printSongInfo("Jiwana Maya", "Purna Rai"))


interface MovieDetails {
    readonly name: string,
    ratings: number,
    printMovieInfo(name: string, price: number, ratings: number): string | number;
}

interface MovieGenra extends MovieDetails {
    genra: string;
}

const movie1: MovieGenra = {
    name: 'Doomsday',
    genra: 'Action',
    ratings: 8.9,
    printMovieInfo(name: string, price: number, ratings: number): string | number {
        return `Movie name: ${name} Price:${price} Ratings: ${ratings}`;
    }
}

const response = movie1.printMovieInfo('Spider-man Brand New Day', 400, 8.5)
console.log(response)