# 📘 Proyecto: Método Húngaro con Interfaz Web

### 👤 Autor principal
**José Sebastián Rossa Cruz**

### 🤝 Colaborador
**Selvin Vásquez**

---

## 🧮 Descripción del proyecto

Este proyecto implementa el **algoritmo del Método Húngaro** para resolver problemas de **asignación óptima**, donde se busca **minimizar costos o maximizar beneficios** al asignar trabajadores a tareas.  

El objetivo fue crear una **aplicación web moderna**, visualmente atractiva y totalmente funcional, que permita ingresar una matriz de costos o beneficios y obtener automáticamente la asignación óptima utilizando **Python y Flask**, con una interfaz dinámica en **HTML, CSS y JavaScript**.

---

## ⚙️ Funcionalidades principales

- 🔹 **Creación dinámica de matrices**: el usuario puede definir cuántas filas (trabajadores) y columnas (tareas) desea.
- 🔹 **Ingreso de datos manual o por archivo CSV**.
- 🔹 **Opción de ejemplo predefinido** para probar el algoritmo fácilmente.
- 🔹 **Selección entre minimizar costo o maximizar beneficio.**
- 🔹 **Ejecución del Método Húngaro en el servidor Flask** (Python).
- 🔹 **Visualización clara de la asignación óptima**, con celdas resaltadas.
- 🔹 **Exportación del resultado a CSV y PDF (formato limpio y profesional).**
- 🔹 **Cambio de tema oscuro / claro** con persistencia en el navegador.
- 🔹 **Ventana informativa** sobre el funcionamiento del método.

---

## 🖥️ Tecnologías utilizadas

| Componente | Herramienta |
|-------------|-------------|
| Backend | Python 3 + Flask |
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Estilos | Diseño moderno con sombras, bordes redondeados y tipografía Poppins |
| Librerías externas | `html2canvas`, `jspdf` |
| Estructura del proyecto | Plantillas (`plantillas/`), archivos estáticos (`estaticos/`), aplicación principal (`aplicacion.py`) |

---

## 🧠 Explicación del algoritmo Húngaro

1. **Normalización:**  
   Si se busca maximizar beneficios, los valores se transforman en costos equivalentes por complementación.

2. **Inicialización:**  
   Se definen los potenciales `u` (filas) y `v` (columnas), así como una asignación vacía.

3. **Iteración:**  
   Se buscan caminos de costo reducido mínimo para mejorar la asignación.

4. **Ajuste de potenciales:**  
   Se actualizan los valores de `u` y `v` para permitir nuevos avances.

5. **Reconstrucción:**  
   Se obtiene la asignación final óptima.

6. **Resultado:**  
   Se calcula el total (costo o beneficio) sobre la matriz original.

> El algoritmo tiene una complejidad temporal de **O(n³)** y admite **matrices rectangulares** (no necesariamente cuadradas).

---

## 🗂️ Estructura del proyecto

```
metodo_hungaro/
│
├── aplicacion.py               # Lógica principal en Flask
├── requerimientos.txt          # Dependencias del entorno virtual
│
├── plantillas/
│   └── index.html              # Interfaz principal
│
├── estaticos/
│   ├── estilos.css             # Estilos visuales
│   └── aplicacion.js           # Lógica del frontend
│
└── README.md                   # Este archivo
```

---

## 🚀 Cómo ejecutar el proyecto

1. **Clonar o descargar el repositorio.**
2. Abrir una terminal en la carpeta del proyecto.
3. Crear un entorno virtual:
   ```bash
   python3 -m venv venv
   ```
4. Activar el entorno (Mac/Linux):
   ```bash
   source venv/bin/activate
   ```
   o en Windows:
   ```bash
   venv\Scripts\activate
   ```
5. Instalar dependencias:
   ```bash
   pip install -r requerimientos.txt
   ```
6. Ejecutar la aplicación:
   ```bash
   python3 aplicacion.py
   ```
7. Abrir en el navegador:
   ```
   http://127.0.0.1:5000
   ```

---

## 🧾 Exportación de resultados

- **CSV:** se puede descargar tanto la matriz ingresada como el resultado final.  
- **PDF:** genera un documento limpio, sin botones, con los datos, modo seleccionado y metadatos.

> El PDF muestra el resultado con fondo blanco, título, fecha, modo de ejecución y los colaboradores.

---

## 💡 Mejoras futuras

- Soporte para exportar matrices grandes a varias páginas en PDF.  
- Implementar animación del proceso paso a paso.  
- Agregar soporte para visualización gráfica del grafo bipartito.

---

## 🏁 Conclusión

El proyecto **Método Húngaro Web** fue desarrollado con el objetivo de combinar **optimización matemática** y **diseño web moderno**, demostrando cómo un algoritmo clásico puede implementarse en una aplicación visual, interactiva y profesional.  

Este trabajo representa un avance en la comprensión de los **algoritmos de optimización** y su aplicación práctica en entornos reales.

## Capturas de funciones

![IMAGEN DE INICIO](image.png)
![EJEMPLO MATRIZ](image-1.png)
![RESPUESTA A LA MATRIZ](image-2.png)
![PDF DE LA RESPUESTA](image-3.png)
