const replies = 
    `It is certain
    It is decidedly so
    Without a doubt
    Yes definitely
    You may rely on it
    As I see it, yes
    Most likely
    Outlook good
    Yes
    Signs point to yes
    Reply hazy, try again
    Ask again later
    Better not tell you now
    Cannot predict now
    Concentrate and ask again
    Don't count on it
    My reply is no
    My sources say no
    Outlook not so good
    Very doubtful`.split('\n').map(m=>m.toUpperCase().trim())

function randomPhrase() {
    index = Math.floor(Math.random() * 20)
    return [replies[index], index]
}

function flip(flipped) {
    const eight  = document.getElementById('eight')
    const die    = document.getElementById('die')
    const window = document.getElementById('window')
    const text   = document.getElementById('text')
    const tri    = document.getElementById('triangle')

    if (!flipped) {
        eight.style.marginTop = '-170vmin'
        die.style.opacity = '100'
        window.style.transform = 'scaleY(1)'
        eight.style.transform = 'scaleY(0.25)'

        reply = randomPhrase()

        text.textContent = reply[0]
        direction = 2 * (reply[1] % 2) - 1

        console.log(`scaleY(${direction})`)
        tri.style.transform = `scaleY(${direction}) translateY(-5vmin)`

    } else {
        eight.style.marginTop = '20vmin'
        die.style.opacity = '0'
        window.style.transform = 'scaleY(0.25)'
        eight.style.transform = 'scaleY(1)'
    }
}

const delay = ms => new Promise(res => setTimeout(res, ms));

var flipped = false

async function main() {
    ball = document.getElementById('ball')

    if (!flipped) {
        ball.classList.add('shaking')
        await delay(1000)
        ball.classList.remove('shaking')
        await delay(500)
        flip(flipped)
        flipped = true
    } else {
        flip(flipped)
        flipped = false
    }
}