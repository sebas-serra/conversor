namespace SpriteKind {
    export const arbol = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage2`)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage1`)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage0`)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage4`)
})
let arbol: Sprite = null
let jugador: Sprite = null
scene.setBackgroundColor(7)
jugador = sprites.create(assets.image`myImage4`, SpriteKind.Player)
jugador.setPosition(80, 80)
controller.moveSprite(jugador)
jugador.setStayInScreen(true)
for (let index = 0; index < 4; index++) {
    arbol = sprites.create(assets.image`myImage`, SpriteKind.arbol)
    arbol.setPosition(randint(15, 145), randint(15, 145))
}
