namespace SpriteKind {
    export const arbol = SpriteKind.create()
    export const mercado = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage2`)
})
function abrir_menu () {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    menu_abierto = true
    controller.moveSprite(jugador, 0, 0)
    pause(150)
    pauseUntil(() => !(controller.A.isPressed()))
    pause(150)
    items = [miniMenu.createMenuItem("" + productos[0] + " - " + ("" + Math.round(coste[0] * 100) / 100) + " kg")]
    index = 0
    while (index <= productos.length - 2) {
        items.push(miniMenu.createMenuItem("" + productos[index + 1] + " - " + ("" + Math.round(coste[index + 1] * 100) / 100) + " kg"))
        index += 1
    }
    items.push(miniMenu.createMenuItem("Ver inventario"))
    items.push(miniMenu.createMenuItem("Cerrar"))
    menu_mercado = miniMenu.createMenuFromArray(items)
    tiempo_apertura = game.runtime()
    miniMenu.setTitle(menu_mercado, "Madera: " + ("" + madera) + " kg")
    miniMenu.onButtonPressed(menu_mercado, miniMenu.Button.A, function (selection, selectedIndex) {
        if (game.runtime() - tiempo_apertura >= 400) {
            if (selectedIndex < 5) {
                comprar(selectedIndex)
            } else if (selectedIndex == 5) {
                mostrar_inventario()
            } else {
                cerrar_menu()
            }
        }
    })
    miniMenu.onButtonPressed(menu_mercado, miniMenu.Button.B, function (selection2, selectedIndex2) {
        cerrar_menu()
    })
}
function mostrar_inventario () {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    texto = "INVENTARIO: "
    index2 = 0
    while (index2 <= productos.length - 1) {
        texto = "" + texto + productos[index2] + ": " + ("" + inventario[index2]) + ", "
        index2 += 1
    }
    game.showLongText(texto, DialogLayout.Center)
    abrir_menu()
}
function crear_arbol () {
    arbol2 = sprites.create(assets.image`myImage`, SpriteKind.arbol)
    arbol2.setPosition(randint(10, 150), randint(62, 108))
    arbol2.setStayInScreen(true)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!(menu_abierto)) {
        talado = false
        for (let value of sprites.allOfKind(SpriteKind.arbol)) {
            if (jugador.overlapsWith(value) && talado == false) {
                sprites.destroy(value, effects.disintegrate, 300)
                madera += madera_por_arbol
                info.setScore(madera)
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
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage1`)
})
function comprar (indice: number) {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    cantidad = game.askForNumber("Cantidad de " + productos[indice] + "?", 3)
    if (cantidad <= 0 || !(cantidad)) {
        game.splash("Cantidad no valida", "Solo enteros mayores que 0")
    } else {
        total = Math.round(cantidad * coste[indice] * 100) / 100
        if (total > madera) {
            game.splash("Te falta madera", "Necesitas " + ("" + total) + " kg")
        } else {
            madera = Math.round((madera - total) * 100) / 100
            inventario[indice] = inventario[indice] + cantidad
            info.setScore(madera)
            game.splash("Comprado!", "" + cantidad + " x " + productos[indice])
        }
    }
    abrir_menu()
}
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage0`)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    jugador.setImage(assets.image`myImage4`)
})
function cerrar_menu () {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    controller.moveSprite(jugador, 100, 100)
    pause(200)
    menu_abierto = false
}
let total = 0
let cantidad = 0
let talado = false
let arbol2: Sprite = null
let index2 = 0
let texto = ""
let tiempo_apertura = 0
let menu_mercado: Sprite = null
let index = 0
let items: miniMenu.MenuItem[] = []
let arbol22: Sprite = null
let jugador: Sprite = null
let casa: Sprite = null
let madera_por_arbol = 0
let inventario: number[] = []
let coste: number[] = []
let productos: string[] = []
let madera = 0
let menu_abierto = false
let index22 = 0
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
inventario = [
0,
0,
0,
0,
0
]
info.setScore(0)
madera_por_arbol = 3
scene.setBackgroundColor(7)
casa = sprites.create(assets.image`myImage3`, SpriteKind.mercado)
jugador = sprites.create(assets.image`myImage4`, SpriteKind.Player)
jugador.setPosition(80, 80)
casa.setPosition(80, 28)
controller.moveSprite(jugador)
jugador.setStayInScreen(true)
for (let index3 = 0; index3 < 4; index3++) {
    arbol22 = sprites.create(assets.image`myImage`, SpriteKind.arbol)
    arbol22.setPosition(randint(65, 110), randint(65, 110))
}
game.onUpdateInterval(500, function () {
    if (sprites.allOfKind(SpriteKind.arbol).length == 0) {
        crear_arbol()
    }
})
