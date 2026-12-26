function generateInt() {
    const minimumBound = prompt();
    const maximumBound = prompt();

    const randInt = Math.floor(Math.random() * (maximumBound - minimumBound) + minimumBound)
    console.log(randInt)
}