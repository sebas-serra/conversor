namespace SpriteKind {
    export const arbol = SpriteKind.create()
    export const mercado = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage2`)
})
function abrir_menu () {
    menu_abierto = true
    controller.moveSprite(jugador, 0, 0)
    pause(150)
    items = [miniMenu.createMenuItem("" + productos[0] + "-" + Math.round(coste[0]) * 100 / 100 + "kg")]
    for (let index = 0; index <= productos.length - 2; index++) {
        items.push(miniMenu.createMenuItem("" + productos[index + 1] + "-" + Math.round(coste[index + 1]) * 100 / 100 + "kg"))
    }
    items.push(miniMenu.createMenuItem("Ver inventario"))
    items.push(miniMenu.createMenuItem("Cerrar"))
    menu_mercado = miniMenu.createMenuFromArray(items)
    miniMenu.setTitle(menu_mercado, "Madera: " + madera + " kg")
    miniMenu.onButtonPressed(menu_mercado, miniMenu.Button.A, function (selection, selectedIndex) {
        if (index < 5) {
            comprar(index)
        } else if (index == 5) {
            mostrar_inventario()
        } else {
            cerrar_menu()
        }
    })
    miniMenu.onButtonPressed(menu_mercado, miniMenu.Button.B, function (selection, selectedIndex) {
        cerrar_menu()
    })
}
function mostrar_inventario () {
    menu_mercado = miniMenu.createMenuFromArray(items)
    miniMenu.setTitle(menu_mercado, "Madera: " + madera + " kg")
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!(menu_abierto)) {
        talado = false
    }
    for (let value of sprites.allOfKind(SpriteKind.arbol)) {
        if (jugador.overlapsWith(value) && talado == false) {
            sprites.destroy(value, effects.disintegrate, 300)
            info.setScore(madera)
            madera += madera_por_arbol
            jugador.sayText("" + madera_por_arbol + "kg", 800, false)
            talado = true
        }
    }
    if (talado == false) {
        if (jugador.overlapsWith(casa)) {
            abrir_menu()
        } else {
            jugador.sayText("Busca un arbol", 800, false)
        }
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage1`)
})
function comprar (indice: number) {
	
}
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage0`)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage4`)
})
function cerrar_menu () {
    menu_mercado = miniMenu.createMenuFromArray(items)
    miniMenu.setTitle(menu_mercado, "Madera: " + madera + " kg")
}
let talado = false
let menu_mercado: Sprite = null
let items: miniMenu.MenuItem[] = []
let arbol2: Sprite = null
let jugador: Sprite = null
let casa: Sprite = null
let madera_por_arbol = 0
let coste: number[] = []
let madera = 0
let menu_abierto = false
let productos : string[] = []
let index = 0
menu_abierto = false
madera = 0
productos = [
"Gallina",
"Patata(kg)",
"Cabra",
"Huevo",
"Caballo"
]
coste = [
6,
1.3333,
5,
0.25,
12
]
let inventario = [
0,
0,
0,
0,
0
]
info.setScore(0)
madera_por_arbol = 0
scene.setBackgroundColor(7)
casa = sprites.create(assets.image`myImage3`, SpriteKind.mercado)
jugador = sprites.create(assets.image`myImage4`, SpriteKind.Player)
jugador.setPosition(80, 80)
casa.setPosition(80, 28)
controller.moveSprite(jugador)
jugador.setStayInScreen(true)
for (let index = 0; index < 4; index++) {
    arbol2 = sprites.create(assets.image`myImage`, SpriteKind.arbol)
    arbol2.setPosition(randint(65, 110), randint(65, 110))
}
