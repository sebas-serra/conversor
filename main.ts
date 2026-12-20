//  ===== EL CONVERSOR RURAL (v5): comprar, vender, cambiar y salir =====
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
//  ---------- CÁLCULO Y VALIDACIÓN ----------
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

//  Devuelve el modo actual en texto: comprar, vender o cambiar
function verbo_modo(): string {
    return modos[modo]
}

//  Texto de un producto con su equivalencia en kg de madera
function texto_producto(indice: number): string {
    return productos[indice] + " - " + ("" + calcular_coste(indice, 1)) + " kg"
}

//  Lista numerada de productos, para elegir el destino de un cambio
function lista_productos(): string {
    let texto = "Recibir: "
    for (let i = 0; i < productos.length; i++) {
        texto = texto + ("" + (i + 1)) + "." + productos[i] + " "
    }
    return texto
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
    //  Un elemento por producto y después las opciones del menú
    items = [miniMenu.createMenuItem(texto_producto(0))]
    let index = 0
    while (index <= productos.length - 2) {
        items.push(miniMenu.createMenuItem(texto_producto(index + 1)))
        index += 1
    }
    items.push(miniMenu.createMenuItem("Ver inventario"))
    items.push(miniMenu.createMenuItem("Modo: " + verbo_modo()))
    items.push(miniMenu.createMenuItem("Cerrar"))
    items.push(miniMenu.createMenuItem("Salir"))
    menu_mercado = miniMenu.createMenuFromArray(items)
    tiempo_apertura = game.runtime()
    let titulo = verbo_modo() + " - Madera: " + ("" + madera) + " kg"
    miniMenu.setTitle(menu_mercado, titulo)
    miniMenu.onButtonPressed(menu_mercado, miniMenu.Button.A, function on_button_pressed_a(selection: string, selectedIndex: number) {
        //  Ignora pulsaciones de A durante los primeros 400 ms
        if (game.runtime() - tiempo_apertura >= 400) {
            if (selectedIndex < productos.length) {
                operar(selectedIndex)
            } else if (selectedIndex == productos.length) {
                mostrar_inventario()
            } else if (selectedIndex == productos.length + 1) {
                cambiar_modo()
            } else if (selectedIndex == productos.length + 2) {
                cerrar_menu()
            } else {
                salir_juego()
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

//  Termina el juego
function salir_juego() {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    game.over(true)
}

//  Pasa al siguiente modo (comprar, vender, cambiar) y reabre el menú
function cambiar_modo() {
    
    modo = (modo + 1) % modos.length
    abrir_menu()
}

//  Pide la cantidad, la valida y llama a la operación del modo actual
function operar(indice: number) {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    let mensaje = "Cantidad de " + productos[indice]
    mensaje = mensaje + " a " + verbo_modo() + "?"
    let cantidad = game.askForNumber(mensaje, 4)
    if (!es_cantidad_valida(indice, cantidad)) {
        game.splash("Cantidad no valida", "Enteros (patata: decimales)")
    } else if (modo == modo_vender) {
        vender(indice, cantidad)
    } else if (modo == modo_cambiar) {
        cambiar(indice, cantidad)
    } else {
        comprar(indice, cantidad)
    }
    
    abrir_menu()
}

//  Cambia madera por producto, si alcanza la madera
function comprar(indice: number, cantidad: number) {
    let titulo: any;
    
    let total = calcular_coste(indice, cantidad)
    if (total > madera) {
        game.splash("Te falta madera", "Necesitas " + ("" + total) + " kg")
    } else {
        madera = redondear(madera - total)
        inventario[indice] = redondear(inventario[indice] + cantidad)
        info.setScore(madera)
        titulo = "Comprado! -" + ("" + total) + " kg"
        game.splash(titulo, "" + cantidad + " x " + productos[indice])
    }
    
}

//  Cambia producto por madera, si hay suficiente en el inventario
function vender(indice: number, cantidad: number) {
    let detalle: any;
    let total: number;
    let titulo: any;
    
    if (cantidad > inventario[indice]) {
        detalle = "Tienes " + ("" + inventario[indice])
        game.splash("No tienes tantos", detalle + " x " + productos[indice])
    } else {
        total = calcular_coste(indice, cantidad)
        inventario[indice] = redondear(inventario[indice] - cantidad)
        madera = redondear(madera + total)
        info.setScore(madera)
        titulo = "Vendido! +" + ("" + total) + " kg"
        game.splash(titulo, "" + cantidad + " x " + productos[indice])
    }
    
}

//  Cambia un producto por otro pasando por su equivalencia en madera.
//  Los animales y los huevos solo se pueden recibir en unidades enteras.
function cambiar(origen: number, cantidad: number) {
    let detalle: any;
    if (cantidad > inventario[origen]) {
        detalle = "Tienes " + ("" + inventario[origen])
        game.splash("No tienes tantos", detalle + " x " + productos[origen])
        return
    }
    
    game.showLongText(lista_productos(), DialogLayout.Full)
    let destino = game.askForNumber("Numero de producto?", 1) - 1
    if (destino < 0 || destino >= productos.length || destino == origen) {
        game.splash("Producto no valido", "Elige otro producto")
        return
    }
    
    let recibido = redondear(calcular_coste(origen, cantidad) / coste[destino])
    if (!es_cantidad_valida(destino, recibido)) {
        game.splash("Cambio no posible", "Animales enteros")
        return
    }
    
    inventario[origen] = redondear(inventario[origen] - cantidad)
    inventario[destino] = redondear(inventario[destino] + recibido)
    let titulo = "Cambiado! " + ("" + cantidad) + " x " + productos[origen]
    detalle = "Recibes " + ("" + recibido) + " x " + productos[destino]
    game.splash(titulo, detalle)
}

//  Muestra lo que tiene el jugador y vuelve al menú
function mostrar_inventario() {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    let texto = "INVENTARIO: "
    let index2 = 0
    while (index2 <= productos.length - 1) {
        texto = texto + productos[index2] + ": "
        texto = texto + ("" + inventario[index2]) + ", "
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

//  Tala el árbol que toca el jugador. Devuelve True si había alguno
function talar_arbol(): boolean {
    let texto: any;
    
    for (let value of sprites.allOfKind(SpriteKind.arbol)) {
        if (jugador.overlapsWith(value)) {
            sprites.destroy(value, effects.disintegrate, 300)
            madera += madera_por_arbol
            info.setScore(madera)
            texto = "+" + ("" + madera_por_arbol) + " kg"
            jugador.sayText(texto, 800, false)
            return true
        }
        
    }
    return false
}

//  Botón A en el mundo: tala un árbol o abre el mercado
controller.A.onEvent(ControllerButtonEvent.Pressed, function on_a_pressed() {
    if (!menu_abierto) {
        if (!talar_arbol()) {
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
let tiempo_apertura = 0
let menu_mercado : Sprite = null
let items : miniMenu.MenuItem[] = []
let jugador : Sprite = null
let casa : Sprite = null
let productos : string[] = []
let coste : number[] = []
let inventario : number[] = []
let modos : string[] = []
let modo_comprar = 0
let modo_vender = 1
let modo_cambiar = 2
let modo = 0
let menu_abierto = false
let madera = 0
let madera_por_arbol = 3
let indice_patata = 1
productos = ["Gallina", "Patata(kg)", "Cabra", "Huevo", "Caballo"]
coste = [6, 1.3333, 5, 0.25, 12]
inventario = [0, 0, 0, 0, 0]
modos = ["comprar", "vender", "cambiar"]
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
