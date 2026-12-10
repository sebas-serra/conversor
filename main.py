def on_a_pressed():
    global o
    o = puesto_actual()
    if o == -1:
        jugador.say_text("Ve a un puesto", 1000, False)
    elif o == 5:
        game.splash("Hasta pronto!")
        game.over(True)
    else:
        convertir(o)
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

# Pinta el prado y el nombre debajo de cada puesto
def dibujar_fondo():
    global fondo
    fondo = image.create(160, 120)
    fondo.fill(7)
    i = 0
    while i <= len(productos) - 1:
        fondo.print(productos[i],
            pos_x[i] - len(productos[i]) * 3,
            pos_y[i] + 13,
            15)
        i += 1
    scene.set_background_image(fondo)

# Crea el personaje y lo controla con las flechas
def crear_jugador():
    global mago
    mago = sprites.create(assets.image("""
        miImagen
        """), SpriteKind.player)
    mago.set_position(80, 55)
    mago.z = 10
    mago.set_stay_in_screen(True)
    controller.move_sprite(mago, 70, 70)
    return mago

# Calcula los kg de leña con 2 decimales
def calcular_lena(j: number, cantidad: number):
    return Math.round(cantidad * lena[j] * 100) / 100

# Crea un cuadrado de color por cada puesto
def crear_puestos():
    k = 0
    while k <= len(productos) - 1:
        cuadro = image.create(20, 20)
        cuadro.fill(colores[k])
        puesto = sprites.create(cuadro, SpriteKind.food)
        puesto.set_position(pos_x[k], pos_y[k])
        puestos.append(puesto)
        k += 1

# Devuelve el puesto donde está el jugador, o -1 si no hay ninguno
def puesto_actual():
    l = 0
    while l <= len(puestos) - 1:
        if jugador.overlaps_with(puestos[l]):
            return l
        l += 1
    return -1
    
# Pide la cantidad del producto y muestra el resultado
def convertir(m: number):
    global cantidad3
    cantidad3 = game.ask_for_number("Cantidad de " + productos[m] + "?", 5)
    if cantidad_valida(m, cantidad3):
        jugador.say_text("" + str(calcular_lena(m, cantidad3)) + " kg!", 2000, False)
    else:
        jugador.say_text("Eso no vale!", 2000, False)
# Comprueba que la cantidad sea positiva y entera si hace falta
def cantidad_valida(n: number, cantidad2: number):
    if cantidad2 <= 0:
        return False
    if solo_enteros[n] and cantidad2 % 1 != 0:
        return False
    return True
cantidad3 = 0
puestos: List[Sprite] = []
mago: Sprite = None
fondo: Image = None
o = 0
jugador: Sprite = None
colores: List[number] = []
pos_y: List[number] = []
pos_x: List[number] = []
solo_enteros: List[bool] = []
lena: List[number] = []
productos: List[str] = []
# ===== EL CONVERSOR RURAL =====
# Tabla de conversión (kg de leña por unidad); el último puesto es Salir
productos = ["Gallina", "Patatas", "Cabra", "Huevos", "Caballo", "Salir"]
lena = [6, 2 / 1.5, 5, 3 / 12, 12]
solo_enteros = [True, False, True, True, True]
# Posición y color de cada puesto en la pantalla
pos_x = [30, 80, 130, 30, 80, 130]
pos_y = [25, 25, 25, 85, 85, 85]
colores = [4, 14, 13, 1, 12, 2]
# Al pulsar A, actúa según el puesto donde esté el jugador
# ===== INICIO =====
dibujar_fondo()
crear_puestos()
jugador = crear_jugador()