// Objects as Function Return Values
function NewUser(): {
    userName: string;
    userID: number;
    location: string;
} {
    return {
        userName: "Loki",
        userID: 1,
        location: "Asgard"
    };
}

const userResult = NewUser();

console.log(
    `Username: ${userResult.userName} UserID: ${userResult.userID} Location: ${userResult.location}`
);