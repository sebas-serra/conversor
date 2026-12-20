//  ===== EL CONVERSOR RURAL (v4): comprar y vender, validación y código modular =====
namespace SpriteKind {
    export const arbol = SpriteKind.create()
    export const mercado = SpriteKind.create()
}

controller.up.onEvent(ControllerButtonEvent.Pressed, function on_up_pressed() {
    jugador.setImage(assets.image`
        myImage2
        `)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function on_left_pressed() {
    jugador.setImage(assets.image`
        myImage1
        `)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function on_right_pressed() {
    jugador.setImage(assets.image`
        myImage0
        `)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function on_down_pressed() {
    jugador.setImage(assets.image`
        myImage4
        `)
})
//  ---------- FUNCIONES DE CÁLCULO Y VALIDACIÓN ----------
//  Redondea un número a 2 decimales
function redondear(valor: number): number {
    return Math.round(valor * 100) / 100
}

//  Devuelve los kg de madera que equivalen a una cantidad de un producto
function calcular_coste(indice: number, cantidad: number): number {
    return redondear(cantidad * coste[indice])
}

//  Comprueba que la cantidad sea mayor que 0.
//  Solo la patata (en kg) admite decimales; animales y huevos, enteros.
function es_cantidad_valida(indice: number, cantidad: number): boolean {
    if (!cantidad || cantidad <= 0) {
        return false
    }
    
    if (indice != indice_patata && cantidad % 1 != 0) {
        return false
    }
    
    return true
}

//  Devuelve "comprar" o "vender" según el modo actual
function verbo_modo(): string {
    if (modo_venta) {
        return "vender"
    }
    
    return "comprar"
}

//  ---------- MENÚ DEL MERCADO ----------
//  Abre el menú del mercado con mini menu
function abrir_menu() {
    
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    menu_abierto = true
    controller.moveSprite(jugador, 0, 0)
    pause(150)
    //  Espera a que se suelte A para que el menú no reciba esa pulsación
    pauseUntil(function on_pause_until(): boolean {
        return !controller.A.isPressed()
    })
    pause(150)
    //  Un elemento por producto, con su equivalencia en kg de madera
    items = [miniMenu.createMenuItem(productos[0] + " - " + ("" + calcular_coste(0, 1)) + " kg")]
    let index = 0
    while (index <= productos.length - 2) {
        items.push(miniMenu.createMenuItem(productos[index + 1] + " - " + ("" + calcular_coste(index + 1, 1)) + " kg"))
        index += 1
    }
    items.push(miniMenu.createMenuItem("Ver inventario"))
    if (modo_venta) {
        items.push(miniMenu.createMenuItem("Cambiar a Comprar"))
    } else {
        items.push(miniMenu.createMenuItem("Cambiar a Vender"))
    }
    
    items.push(miniMenu.createMenuItem("Cerrar"))
    menu_mercado = miniMenu.createMenuFromArray(items)
    tiempo_apertura = game.runtime()
    miniMenu.setTitle(menu_mercado, verbo_modo() + " - Madera: " + ("" + madera) + " kg")
    miniMenu.onButtonPressed(menu_mercado, miniMenu.Button.A, function on_button_pressed_a(selection: string, selectedIndex: number) {
        //  Ignora pulsaciones de A durante los primeros 400 ms
        if (game.runtime() - tiempo_apertura >= 400) {
            if (selectedIndex < productos.length) {
                operar(selectedIndex)
            } else if (selectedIndex == productos.length) {
                mostrar_inventario()
            } else if (selectedIndex == productos.length + 1) {
                cambiar_modo()
            } else {
                cerrar_menu()
            }
            
        }
        
    })
    miniMenu.onButtonPressed(menu_mercado, miniMenu.Button.B, function on_button_pressed_b(selection2: string, selectedIndex2: number) {
        cerrar_menu()
    })
}

//  Cierra el menú y devuelve el control al jugador
function cerrar_menu() {
    
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    controller.moveSprite(jugador, 100, 100)
    pause(200)
    menu_abierto = false
}

//  Alterna entre comprar y vender, y vuelve a abrir el menú
function cambiar_modo() {
    
    modo_venta = !modo_venta
    abrir_menu()
}

//  Pide la cantidad, la valida y llama a comprar o vender según el modo
function operar(indice: number) {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    let cantidad = game.askForNumber("Cantidad de " + productos[indice] + " a " + verbo_modo() + "?", 4)
    if (!es_cantidad_valida(indice, cantidad)) {
        game.splash("Cantidad no valida", "Enteros (patata: decimales)")
    } else if (modo_venta) {
        vender(indice, cantidad)
    } else {
        comprar(indice, cantidad)
    }
    
    abrir_menu()
}

//  Cambia madera por producto, si alcanza la madera
function comprar(indice: number, cantidad: number) {
    
    let total = calcular_coste(indice, cantidad)
    if (total > madera) {
        game.splash("Te falta madera", "Necesitas " + ("" + total) + " kg")
    } else {
        madera = redondear(madera - total)
        inventario[indice] = redondear(inventario[indice] + cantidad)
        info.setScore(madera)
        game.splash("Comprado! -" + ("" + total) + " kg", "" + cantidad + " x " + productos[indice])
    }
    
}

//  Cambia producto por madera, si hay suficiente en el inventario
function vender(indice: number, cantidad: number) {
    let total: number;
    
    if (cantidad > inventario[indice]) {
        game.splash("No tienes tantos", "Tienes " + ("" + inventario[indice]) + " x " + productos[indice])
    } else {
        total = calcular_coste(indice, cantidad)
        inventario[indice] = redondear(inventario[indice] - cantidad)
        madera = redondear(madera + total)
        info.setScore(madera)
        game.splash("Vendido! +" + ("" + total) + " kg", "" + cantidad + " x " + productos[indice])
    }
    
}

//  Muestra lo que tiene el jugador y vuelve al menú
function mostrar_inventario() {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    let texto = "INVENTARIO: "
    let index2 = 0
    while (index2 <= productos.length - 1) {
        texto = texto + productos[index2] + ": " + ("" + inventario[index2]) + ", "
        index2 += 1
    }
    game.showLongText(texto, DialogLayout.Center)
    abrir_menu()
}

//  ---------- ÁRBOLES Y MUNDO ----------
//  Crea un árbol en una posición aleatoria dentro de la pantalla
function crear_arbol() {
    let arbol = sprites.create(assets.image`
        myImage
        `, SpriteKind.arbol)
    arbol.setPosition(randint(10, 150), randint(62, 108))
    arbol.setStayInScreen(true)
}

//  Botón A en el mundo: tala un árbol o abre el mercado
controller.A.onEvent(ControllerButtonEvent.Pressed, function on_a_pressed() {
    
    if (!menu_abierto) {
        talado = false
        for (let value of sprites.allOfKind(SpriteKind.arbol)) {
            if (jugador.overlapsWith(value) && talado == false) {
                sprites.destroy(value, effects.disintegrate, 300)
                madera += madera_por_arbol
                info.setScore(madera)
                jugador.sayText("+" + ("" + madera_por_arbol) + " kg", 800, false)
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
//  Si no queda ningún árbol, hace aparecer uno
game.onUpdateInterval(500, function on_update_interval() {
    if (sprites.allOfKind(SpriteKind.arbol).length == 0) {
        crear_arbol()
    }
    
})
//  ---------- VARIABLES Y ARRANQUE ----------
let talado = false
let tiempo_apertura = 0
let menu_mercado : Sprite = null
let items : miniMenu.MenuItem[] = []
let jugador : Sprite = null
let casa : Sprite = null
let productos : string[] = []
let coste : number[] = []
let inventario : number[] = []
let modo_venta = false
let menu_abierto = false
let madera = 0
let madera_por_arbol = 3
let indice_patata = 1
productos = ["Gallina", "Patata(kg)", "Cabra", "Huevo", "Caballo"]
coste = [6, 1.3333, 5, 0.25, 12]
inventario = [0, 0, 0, 0, 0]
info.setScore(0)
scene.setBackgroundColor(7)
casa = sprites.create(assets.image`
    myImage3
    `, SpriteKind.mercado)
casa.setPosition(80, 28)
jugador = sprites.create(assets.image`
    myImage4
    `, SpriteKind.Player)
jugador.setPosition(80, 80)
controller.moveSprite(jugador)
jugador.setStayInScreen(true)
for (let index3 = 0; index3 < 4; index3++) {
    crear_arbol()
}
