controller.A.onEvent(ControllerButtonEvent.Pressed, function on_a_pressed() {
    
    o = puesto_actual()
    if (o == -1) {
        jugador.sayText("Ve a un puesto", 1000, false)
    } else if (o == 5) {
        game.splash("Hasta pronto!")
        game.over(true)
    } else {
        convertir(o)
    }
    
})
//  Pinta el prado y el nombre debajo de cada puesto
function dibujar_fondo() {
    
    fondo = image.create(160, 120)
    fondo.fill(7)
    let i = 0
    while (i <= productos.length - 1) {
        fondo.print(productos[i], pos_x[i] - productos[i].length * 3, pos_y[i] + 13, 15)
        i += 1
    }
    scene.setBackgroundImage(fondo)
}

//  Crea el personaje y lo controla con las flechas
function crear_jugador(): Sprite {
    
    mago = sprites.create(assets.image`
        miImagen
        `, SpriteKind.Player)
    mago.setPosition(80, 55)
    mago.z = 10
    mago.setStayInScreen(true)
    controller.moveSprite(mago, 70, 70)
    return mago
}

//  Calcula los kg de leña con 2 decimales
function calcular_lena(j: number, cantidad: number): number {
    return Math.round(cantidad * lena[j] * 100) / 100
}

//  Crea un cuadrado de color por cada puesto
function crear_puestos() {
    let cuadro: Image;
    let puesto: Sprite;
    let k = 0
    while (k <= productos.length - 1) {
        cuadro = image.create(20, 20)
        cuadro.fill(colores[k])
        puesto = sprites.create(cuadro, SpriteKind.Food)
        puesto.setPosition(pos_x[k], pos_y[k])
        puestos.push(puesto)
        k += 1
    }
}

//  Devuelve el puesto donde está el jugador, o -1 si no hay ninguno
function puesto_actual(): number {
    let l = 0
    while (l <= puestos.length - 1) {
        if (jugador.overlapsWith(puestos[l])) {
            return l
        }
        
        l += 1
    }
    return -1
}

//  Pide la cantidad del producto y muestra el resultado
function convertir(m: number) {
    
    cantidad3 = game.askForNumber("Cantidad de " + productos[m] + "?", 5)
    if (cantidad_valida(m, cantidad3)) {
        jugador.sayText("" + ("" + calcular_lena(m, cantidad3)) + " kg!", 2000, false)
    } else {
        jugador.sayText("Eso no vale!", 2000, false)
    }
    
}

//  Comprueba que la cantidad sea positiva y entera si hace falta
function cantidad_valida(n: number, cantidad2: number): boolean {
    if (cantidad2 <= 0) {
        return false
    }
    
    if (solo_enteros[n] && cantidad2 % 1 != 0) {
        return false
    }
    
    return true
}

let cantidad3 = 0
let puestos : Sprite[] = []
let mago : Sprite = null
let fondo : Image = null
let o = 0
let jugador : Sprite = null
let colores : number[] = []
let pos_y : number[] = []
let pos_x : number[] = []
let solo_enteros : boolean[] = []
let lena : number[] = []
let productos : string[] = []
//  ===== EL CONVERSOR RURAL =====
//  Tabla de conversión (kg de leña por unidad); el último puesto es Salir
productos = ["Gallina", "Patatas", "Cabra", "Huevos", "Caballo", "Salir"]
lena = [6, 2 / 1.5, 5, 3 / 12, 12]
solo_enteros = [true, false, true, true, true]
//  Posición y color de cada puesto en la pantalla
pos_x = [30, 80, 130, 30, 80, 130]
pos_y = [25, 25, 25, 85, 85, 85]
colores = [4, 14, 13, 1, 12, 2]
//  Al pulsar A, actúa según el puesto donde esté el jugador
//  ===== INICIO =====
dibujar_fondo()
crear_puestos()
jugador = crear_jugador()
