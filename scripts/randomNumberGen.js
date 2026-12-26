function generateInt() {
    const minimumBound = Number(prompt());
    const maximumBound = Number(prompt());

    const randInt = Math.floor(Math.random() * (maximumBound - minimumBound) + minimumBound)
    console.log(randInt)
}