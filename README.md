# El conversor rural 🌲🐓

Videojuego hecho con **MakeCode Arcade** (Python y bloques) para la práctica AC11 de La Salle Gracia. El jugador tala árboles para conseguir leña de pino y la intercambia por productos rurales en el mercado de Alcubilla de Avellaneda.

**Autor:** Sebastian Serrano

**Juega aquí:** [[juego]](https://arcade.makecode.com/S90638-21757-70252-59871)

---

## Cómo se juega

| Control | Acción |
|---|---|
| Flechas | Mover al personaje (cambia de imagen según la dirección) |
| **A** junto a un árbol | Talar el árbol: da 3 kg de leña |
| **A** junto a la casa | Abrir el mercado |
| **A** en el menú | Elegir una opción |
| **B** en el menú | Cerrar el menú |

Cuando se corta el último árbol, aparece uno nuevo.

## Tabla de conversión

| Producto | Equivalencia en leña |
|---|---|
| 1 gallina | 6 kg |
| 1,5 kg de patata | 2 kg (1,33 kg por kg de patata) |
| 1 cabra | 5 kg |
| 12 huevos | 3 kg (0,25 kg por huevo) |
| 1 caballo | 12 kg |

Los resultados se redondean a **2 decimales**.

## Funcionalidades

- **Menú principal** con los cinco productos, el inventario, el modo y las opciones de cerrar y salir.
- **Submenú de cantidad**, donde se escribe cuántas unidades (o kg de patata) se quieren.
- **Tres modos**, que se alternan con la opción *Modo*:
  - **Comprar**: leña por producto.
  - **Vender**: producto por leña.
  - **Cambiar**: un producto por otro (por ejemplo, 2 gallinas por 1 caballo), pasando por su equivalencia en leña. *(Repte extra: conversiones en dos direcciones.)*
- **Inventario** con lo que ha comprado el jugador.
- **Salir** termina el juego. *Cerrar* solo cierra el menú.

## Control de errores

El enunciado avisa de que habrá vecinos «graciosos», así que el programa valida lo que se escribe:

- Cantidades de `0` o vacías: «Cantidad no valida».
- Los **animales y los huevos solo se pueden intercambiar enteros**: `1.5` gallinas se rechaza. La patata, que se mide en kg, sí admite decimales.
- Madera insuficiente: «Te falta madera», con los kg que hacen falta.
- Vender o cambiar más de lo que se tiene: «No tienes tantos».
- Cambiar un producto por sí mismo o por un número que no existe: «Producto no valido».
- Cambios que darían un animal o un huevo a medias: «Cambio no posible».

## Estructura del código

El código está organizado en funciones en `snake_case`, con parámetros y valores de retorno, y cada una lleva su comentario.

| Función | Qué hace |
|---|---|
| `redondear(valor)` | Redondea a 2 decimales |
| `calcular_coste(indice, cantidad)` | Devuelve los kg de leña de una cantidad de un producto |
| `es_cantidad_valida(indice, cantidad)` | Valida la cantidad según el producto |
| `texto_producto(indice)` | Texto del producto y su equivalencia, para el menú |
| `lista_productos()` | Lista numerada para elegir el producto de destino |
| `abrir_menu()` | Construye y abre el menú del mercado |
| `cerrar_menu()` | Cierra el menú y devuelve el control al jugador |
| `cambiar_modo()` | Pasa de comprar a vender, a cambiar y vuelta |
| `operar(indice)` | Pide la cantidad, valida y llama a la operación del modo |
| `comprar(indice, cantidad)` | Cambia leña por producto |
| `vender(indice, cantidad)` | Cambia producto por leña |
| `cambiar(origen, cantidad)` | Cambia un producto por otro |
| `mostrar_inventario()` | Muestra lo que tiene el jugador |
| `salir_juego()` | Termina el juego |
| `crear_arbol()` | Crea un árbol en un punto aleatorio de la pantalla |
| `talar_arbol()` | Tala el árbol que toca el jugador |

## Capturas de pantalla


### Mundo y tala de árboles
Mundo del juego
<img width="997" height="755" alt="image" src="https://github.com/user-attachments/assets/3628c223-4f9c-418d-9de9-0c6668ca466c" />

Talar un árbol
<img width="402" height="490" alt="image" src="https://github.com/user-attachments/assets/17d14b8c-264a-47f1-9358-c676e3294d4e" />


### Menú del mercado
Menú principal
<img width="826" height="701" alt="image" src="https://github.com/user-attachments/assets/94e61eaf-8266-4f30-82d1-0bc1be0c506f" />

### Compra y errores
Compra correcta
<img width="1000" height="741" alt="image" src="https://github.com/user-attachments/assets/d5638e1e-db1a-4591-bc62-6042ced37df7" />

Cantidad no válida
<img width="995" height="750" alt="image" src="https://github.com/user-attachments/assets/a18c3f2b-79e5-4bdf-9be3-7ee088988ae3" />

Falta madera
<img width="997" height="747" alt="image" src="https://github.com/user-attachments/assets/6045308d-4dd5-49cc-b7b8-856358834d70" />

### Vender y cambiar
Venta
<img width="982" height="742" alt="image" src="https://github.com/user-attachments/assets/c0c0744c-3b90-4ecc-bd48-64e26e3cf29f" />

Cambio de producto
<img width="1007" height="743" alt="image" src="https://github.com/user-attachments/assets/9bb241b8-8abd-46c3-bcf5-d1d1690766d9" />

