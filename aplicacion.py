from flask import Flask, render_template, request, jsonify

# Configurar carpetas en español
aplicacion = Flask(
    __name__,
    template_folder="plantillas",
    static_folder="estaticos",
    static_url_path="/static"
)

def metodo_hungaro(matriz_costos):
    """
    Implementación del algoritmo Húngaro (admite matrices rectangulares).
    Devuelve (asignacion_por_fila, total).
    """
    n = len(matriz_costos)
    m = len(matriz_costos[0]) if n > 0 else 0

    u = [0] * (n + 1)
    v = [0] * (m + 1)
    p = [0] * (m + 1)
    camino = [0] * (m + 1)

    for i in range(1, n + 1):
        p[0] = i
        j0 = 0
        minv = [float('inf')] * (m + 1)
        usado = [False] * (m + 1)
        while True:
            usado[j0] = True
            i0 = p[j0]
            delta = float('inf')
            j1 = 0
            for j in range(1, m + 1):
                if not usado[j]:
                    actual = matriz_costos[i0 - 1][j - 1] - u[i0] - v[j]
                    if actual < minv[j]:
                        minv[j] = actual
                        camino[j] = j0
                    if minv[j] < delta:
                        delta = minv[j]
                        j1 = j
            for j in range(m + 1):
                if usado[j]:
                    u[p[j]] += delta
                    v[j] -= delta
                else:
                    minv[j] -= delta
            j0 = j1
            if p[j0] == 0:
                break
        while True:
            j1 = camino[j0]
            p[j0] = p[j1]
            j0 = j1
            if j0 == 0:
                break

    asignacion = [-1] * n
    for j in range(1, m + 1):
        if p[j] != 0 and p[j] - 1 < n:
            asignacion[p[j] - 1] = j - 1

    total = 0.0
    for i, j in enumerate(asignacion):
        if j != -1:
            total += matriz_costos[i][j]
    return asignacion, total

def resolver_asignacion(matriz, maximizar=False):
    """
    Si maximizar=True, convierte beneficios a costos por complementación.
    Retorna (asignacion_por_fila, total_real).
    """
    if not matriz or not matriz[0]:
        return [], 0.0
    if maximizar:
        max_val = max(max(fila) for fila in matriz)
        matriz_transformada = [[max_val - val for val in fila] for fila in matriz]
    else:
        matriz_transformada = [fila[:] for fila in matriz]
    asignacion, _ = metodo_hungaro(matriz_transformada)
    total_real = sum(matriz[i][j] for i, j in enumerate(asignacion) if j != -1)
    return asignacion, total_real

@aplicacion.route("/")
def inicio():
    return render_template("index.html")

@aplicacion.route("/resolver", methods=["POST"])
def resolver():
    datos = request.get_json(force=True)
    matriz = datos.get("matriz")
    maximizar = bool(datos.get("maximizar", False))

    if not isinstance(matriz, list) or not matriz or not isinstance(matriz[0], list):
        return jsonify({"error": "Matriz inválida."}), 400
    try:
        matriz = [[float(x) for x in fila] for fila in matriz]
    except Exception:
        return jsonify({"error": "Todos los valores deben ser numéricos."}), 400

    asignacion, total = resolver_asignacion(matriz, maximizar=maximizar)
    return jsonify({"asignacion": asignacion, "total": total})

if __name__ == "__main__":
    aplicacion.run(host="127.0.0.1", port=5000, debug=True)