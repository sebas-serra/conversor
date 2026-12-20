# ===== EL CONVERSOR RURAL (v5): comprar, vender, cambiar y salir =====

@namespace
class SpriteKind:
    arbol = SpriteKind.create()
    mercado = SpriteKind.create()

def on_up_pressed():
    jugador.set_image(assets.image("""
        myImage2
        """))
controller.up.on_event(ControllerButtonEvent.PRESSED, on_up_pressed)

def on_left_pressed():
    jugador.set_image(assets.image("""
        myImage1
        """))
controller.left.on_event(ControllerButtonEvent.PRESSED, on_left_pressed)

def on_right_pressed():
    jugador.set_image(assets.image("""
        myImage0
        """))
controller.right.on_event(ControllerButtonEvent.PRESSED, on_right_pressed)

def on_down_pressed():
    jugador.set_image(assets.image("""
        myImage4
        """))
controller.down.on_event(ControllerButtonEvent.PRESSED, on_down_pressed)


# ---------- CÁLCULO Y VALIDACIÓN ----------

# Redondea un número a 2 decimales
def redondear(valor: number):
    return Math.round(valor * 100) / 100


# Devuelve los kg de madera que equivalen a una cantidad de un producto
def calcular_coste(indice: number, cantidad: number):
    return redondear(cantidad * coste[indice])


# Comprueba que la cantidad sea mayor que 0.
# Solo la patata (en kg) admite decimales; animales y huevos, enteros.
def es_cantidad_valida(indice: number, cantidad: number):
    if not (cantidad) or cantidad <= 0:
        return False
    if indice != indice_patata and cantidad % 1 != 0:
        return False
    return True


# Devuelve el modo actual en texto: comprar, vender o cambiar
def verbo_modo():
    return modos[modo]


# Texto de un producto con su equivalencia en kg de madera
def texto_producto(indice: number):
    return productos[indice] + " - " + str(calcular_coste(indice, 1)) + " kg"


# Lista numerada de productos, para elegir el destino de un cambio
def lista_productos():
    texto = "Recibir: "
    for i in range(len(productos)):
        texto = texto + str(i + 1) + "." + productos[i] + " "
    return texto


# ---------- MENÚ DEL MERCADO ----------

# Abre el menú del mercado con mini menu
def abrir_menu():
    global menu_abierto, items, menu_mercado, tiempo_apertura
    sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
    menu_abierto = True
    controller.move_sprite(jugador, 0, 0)
    pause(150)
    # Espera a que se suelte A para que el menú no reciba esa pulsación
    def on_pause_until():
        return not (controller.A.is_pressed())
    pause_until(on_pause_until)
    pause(150)
    # Un elemento por producto y después las opciones del menú
    items = [miniMenu.create_menu_item(texto_producto(0))]
    index = 0
    while index <= len(productos) - 2:
        items.append(miniMenu.create_menu_item(texto_producto(index + 1)))
        index += 1
    items.append(miniMenu.create_menu_item("Ver inventario"))
    items.append(miniMenu.create_menu_item("Modo: " + verbo_modo()))
    items.append(miniMenu.create_menu_item("Cerrar"))
    items.append(miniMenu.create_menu_item("Salir"))
    menu_mercado = miniMenu.create_menu_from_array(items)
    tiempo_apertura = game.runtime()
    titulo = verbo_modo() + " - Madera: " + str(madera) + " kg"
    miniMenu.set_title(menu_mercado, titulo)

    def on_button_pressed_a(selection, selectedIndex):
        # Ignora pulsaciones de A durante los primeros 400 ms
        if game.runtime() - tiempo_apertura >= 400:
            if selectedIndex < len(productos):
                operar(selectedIndex)
            elif selectedIndex == len(productos):
                mostrar_inventario()
            elif selectedIndex == len(productos) + 1:
                cambiar_modo()
            elif selectedIndex == len(productos) + 2:
                cerrar_menu()
            else:
                salir_juego()
    miniMenu.on_button_pressed(menu_mercado, miniMenu.Button.A,
        on_button_pressed_a)

    def on_button_pressed_b(selection2, selectedIndex2):
        cerrar_menu()
    miniMenu.on_button_pressed(menu_mercado, miniMenu.Button.B,
        on_button_pressed_b)


# Cierra el menú y devuelve el control al jugador
def cerrar_menu():
    global menu_abierto
    sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
    controller.move_sprite(jugador, 100, 100)
    pause(200)
    menu_abierto = False


# Termina el juego
def salir_juego():
    sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
    game.over(True)


# Pasa al siguiente modo (comprar, vender, cambiar) y reabre el menú
def cambiar_modo():
    global modo
    modo = (modo + 1) % len(modos)
    abrir_menu()


# Pide la cantidad, la valida y llama a la operación del modo actual
def operar(indice: number):
    sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
    mensaje = "Cantidad de " + productos[indice]
    mensaje = mensaje + " a " + verbo_modo() + "?"
    cantidad = game.ask_for_number(mensaje, 4)
    if not (es_cantidad_valida(indice, cantidad)):
        game.splash("Cantidad no valida", "Enteros (patata: decimales)")
    elif modo == modo_vender:
        vender(indice, cantidad)
    elif modo == modo_cambiar:
        cambiar(indice, cantidad)
    else:
        comprar(indice, cantidad)
    abrir_menu()


# Cambia madera por producto, si alcanza la madera
def comprar(indice: number, cantidad: number):
    global madera
    total = calcular_coste(indice, cantidad)
    if total > madera:
        game.splash("Te falta madera", "Necesitas " + str(total) + " kg")
    else:
        madera = redondear(madera - total)
        inventario[indice] = redondear(inventario[indice] + cantidad)
        info.set_score(madera)
        titulo = "Comprado! -" + str(total) + " kg"
        game.splash(titulo, str(cantidad) + " x " + productos[indice])


# Cambia producto por madera, si hay suficiente en el inventario
def vender(indice: number, cantidad: number):
    global madera
    if cantidad > inventario[indice]:
        detalle = "Tienes " + str(inventario[indice])
        game.splash("No tienes tantos", detalle + " x " + productos[indice])
    else:
        total = calcular_coste(indice, cantidad)
        inventario[indice] = redondear(inventario[indice] - cantidad)
        madera = redondear(madera + total)
        info.set_score(madera)
        titulo = "Vendido! +" + str(total) + " kg"
        game.splash(titulo, str(cantidad) + " x " + productos[indice])


# Cambia un producto por otro pasando por su equivalencia en madera.
# Los animales y los huevos solo se pueden recibir en unidades enteras.
def cambiar(origen: number, cantidad: number):
    if cantidad > inventario[origen]:
        detalle = "Tienes " + str(inventario[origen])
        game.splash("No tienes tantos", detalle + " x " + productos[origen])
        return
    game.show_long_text(lista_productos(), DialogLayout.FULL)
    destino = game.ask_for_number("Numero de producto?", 1) - 1
    if destino < 0 or destino >= len(productos) or destino == origen:
        game.splash("Producto no valido", "Elige otro producto")
        return
    recibido = redondear(calcular_coste(origen, cantidad) / coste[destino])
    if not (es_cantidad_valida(destino, recibido)):
        game.splash("Cambio no posible", "Animales enteros")
        return
    inventario[origen] = redondear(inventario[origen] - cantidad)
    inventario[destino] = redondear(inventario[destino] + recibido)
    titulo = "Cambiado! " + str(cantidad) + " x " + productos[origen]
    detalle = "Recibes " + str(recibido) + " x " + productos[destino]
    game.splash(titulo, detalle)


# Muestra lo que tiene el jugador y vuelve al menú
def mostrar_inventario():
    sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
    texto = "INVENTARIO: "
    index2 = 0
    while index2 <= len(productos) - 1:
        texto = texto + productos[index2] + ": "
        texto = texto + str(inventario[index2]) + ", "
        index2 += 1
    game.show_long_text(texto, DialogLayout.CENTER)
    abrir_menu()


# ---------- ÁRBOLES Y MUNDO ----------

# Crea un árbol en una posición aleatoria dentro de la pantalla
def crear_arbol():
    arbol = sprites.create(assets.image("""
        myImage
        """), SpriteKind.arbol)
    arbol.set_position(randint(10, 150), randint(62, 108))
    arbol.set_stay_in_screen(True)


# Tala el árbol que toca el jugador. Devuelve True si había alguno
def talar_arbol():
    global madera
    for value in sprites.all_of_kind(SpriteKind.arbol):
        if jugador.overlaps_with(value):
            sprites.destroy(value, effects.disintegrate, 300)
            madera += madera_por_arbol
            info.set_score(madera)
            texto = "+" + str(madera_por_arbol) + " kg"
            jugador.say_text(texto, 800, False)
            return True
    return False


# Botón A en el mundo: tala un árbol o abre el mercado
def on_a_pressed():
    if not (menu_abierto):
        if not (talar_arbol()):
            if jugador.overlaps_with(casa):
                abrir_menu()
            else:
                jugador.say_text("Busca un arbol", 800, False)
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)


# Si no queda ningún árbol, hace aparecer uno
def on_update_interval():
    if len(sprites.all_of_kind(SpriteKind.arbol)) == 0:
        crear_arbol()
game.on_update_interval(500, on_update_interval)


# ---------- VARIABLES Y ARRANQUE ----------
tiempo_apertura = 0
menu_mercado: Sprite = None
items: List[miniMenu.MenuItem] = []
jugador: Sprite = None
casa: Sprite = None
productos: List[str] = []
coste: List[number] = []
inventario: List[number] = []
modos: List[str] = []
modo_comprar = 0
modo_vender = 1
modo_cambiar = 2
modo = 0
menu_abierto = False
madera = 0
madera_por_arbol = 3
indice_patata = 1
productos = ["Gallina", "Patata(kg)", "Cabra", "Huevo", "Caballo"]
coste = [6, 1.3333, 5, 0.25, 12]
inventario = [0, 0, 0, 0, 0]
modos = ["comprar", "vender", "cambiar"]
info.set_score(0)
scene.set_background_color(7)
casa = sprites.create(assets.image("""
    myImage3
    """), SpriteKind.mercado)
casa.set_position(80, 28)
jugador = sprites.create(assets.image("""
    myImage4
    """), SpriteKind.player)
jugador.set_position(80, 80)
controller.move_sprite(jugador)
jugador.set_stay_in_screen(True)
for index3 in range(4):
    crear_arbol()