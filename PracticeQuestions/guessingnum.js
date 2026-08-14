let range = prompt("Enter the range");
let num = Math.floor(Math.random() * range) + 1;
let guess = prompt("Guess a number");

while(true){
    if((guess == "quit") || (guess == "Quit")){
        console.log("You quitted");
        break;
    }
    else if(guess == num){
        console.log("Congratulations your guess is right !! correct number is",num);
        break;
    }else if(guess > num){
        guess = prompt("Guess value is high");
    }else{
        guess = prompt("Guess value is low");
    }
}