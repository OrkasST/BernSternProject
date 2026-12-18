const canvas = document.getElementById("screen")
const ctx = canvas.getContext('2d')
const trigger = document.getElementById('trigger')

let hiddenPic = new Image()
let frame = new Image()
let isMediaRedy = false

function resize() {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    if (!isMediaRedy) fillBlack()
}

document.addEventListener("DOMContentLoaded", setup)

function fillBlack() {
    ctx.beginPath()
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.closePath()
}

function setup() {
    resize()
    window.addEventListener('resize', resize)
    frame.src = "../assets/frame.png"
    hiddenPic.src = "../assets/hidden_pic.png"
    hiddenPic.onload = () => {
        isMediaRedy = true
        console.log('isMediaRedy: ', isMediaRedy);
        ctx.clearRect(0,0,canvas.width,canvas.height)
    }
    console.log("Mfy");
    canvas.classList.add("_hidden")
    trigger.addEventListener('click', (e) => {
        e.stopPropagation()
        console.log("Trigger");
        canvas.classList.remove("_hidden")
        setupUpdate();
    })
}

function setupUpdate() {
    canvas.addEventListener('mousemove', (e) => {update(e)})
}

function update(e) {
    ctx.reset()
    let x = e.offsetX
    let y = e.offsetY

    let width = 300
    let height = 500

    let xModifier = width/2
    let yModifier = height/2

    let dx = hiddenPic.width/2 - window.innerWidth/2 + x - xModifier + 11
    let dy = hiddenPic.height/2 - window.innerHeight/2 + y - yModifier + 12
    
    let dWidth = 278
    let dHeight = 473

    ctx.beginPath()
    ctx.fillStyle = "#23325e"
    ctx.fillRect(x-xModifier+11, y-yModifier+12,dWidth,dHeight)
    ctx.closePath()
    ctx.beginPath()
    ctx.drawImage(hiddenPic, dx, dy, dWidth, dHeight, x-xModifier+11, y-yModifier+12, dWidth, dHeight)
    ctx.closePath()
    ctx.beginPath()
    ctx.drawImage(frame, x-xModifier, y-yModifier, width, height)
    ctx.closePath()
}