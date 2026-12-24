// Interface Inheritance (extends)

interface MovieDetails {
    readonly name: string;
    ratings: number;
    printMovieInfo(name: string, price: number, ratings: number): string | number;
}

interface MovieGenre extends MovieDetails {
    genre: string;
}

const movie2: MovieGenre = {
    name: 'Endgame',
    genre: 'Action',
    ratings: 8.9,
    printMovieInfo(name: string, price: number, ratings: number): string | number {
        return `Movie name: ${name} Price: ${price} Ratings: ${ratings}`;
    }
};

const response = movie2.printMovieInfo('Spider-man Brand New Day', 400, 8.5);
console.log(response);