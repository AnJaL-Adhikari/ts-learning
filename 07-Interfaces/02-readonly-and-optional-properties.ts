// Readonly and Optional Properties
interface Movie {
    readonly name: string;
    ratings: number;
    genre?: string;
}

const movie1: Movie = {
    name: "Doomsday",
    ratings: 8,
    genre: "Fictional"
};

console.log(movie1);