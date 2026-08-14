// favorite movie

const favMovie = "Titanic";
let guess = prompt("Guess the movie: ");

while(guess != favMovie){
    if(guess == "quit"){
        console.log("You Quitted!");
        break;
    }
    guess = prompt("wrong guess, Please try again");
}

if(guess == favMovie){
    console.log("Congratulations!");
}