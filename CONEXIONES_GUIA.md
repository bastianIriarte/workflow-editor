# 🔗 Guía de Manejo de Conexiones - Workflow Editor

## ✅ Funcionalidades Implementadas

### 1. **Seleccionar una Conexión**
- Haz **click** sobre cualquier línea de conexión
- La conexión seleccionada se resalta en **color naranja** (#f97316)
- Aparece un panel lateral derecho con la configuración de la conexión

### 2. **Invertir la Dirección de una Conexión**
1. Selecciona la conexión haciendo click sobre ella
2. En el panel lateral derecho, haz click en el botón **"Invertir Dirección"**
3. La conexión cambiará su sentido: `A → B` se convierte en `B → A`
4. Se registra en los logs el cambio realizado

**Ejemplo:**
```javascript
// Antes
{ id: "e1", source: "nodo-1", target: "nodo-2" }
// Flujo: nodo-1 → nodo-2

// Después de invertir
{ id: "e1", source: "nodo-2", target: "nodo-1" }
// Flujo: nodo-2 → nodo-1
```

### 3. **Eliminar una Conexión**

**Opción A - Desde el panel de configuración:**
1. Selecciona la conexión haciendo click sobre ella
2. Haz click en el botón rojo **"Eliminar Conexión"**

**Opción B - Tecla Delete:**
1. Selecciona la conexión
2. Presiona la tecla **Delete** o **Supr**

### 4. **Crear Conexiones con Dirección Específica**

Las conexiones siempre tienen dirección. Para controlar la dirección:

#### Handles de cada Nodo:
- **🟢 Source (Salida)**: Puntos en el lado **derecho** e **inferior**
- **🔵 Target (Entrada)**: Puntos en el lado **izquierdo** y **superior**

#### Cómo crear conexiones:
1. Arrastra desde el punto **derecho o inferior** (verde) del nodo origen
2. Suelta sobre el punto **izquierdo o superior** (azul) del nodo destino
3. La animación de la línea indica la dirección del flujo

**Ejemplos de direcciones:**

```
Conexión Horizontal (izquierda → derecha):
┌─────────┐         ┌─────────┐
│ Nodo A  │────────▶│ Nodo B  │
└─────────┘         └─────────┘
Arrastra desde: handle derecho de A
Suelta en: handle izquierdo de B

Conexión Vertical (arriba → abajo):
┌─────────┐
│ Nodo A  │
└────┬────┘
     │
     ▼
┌─────────┐
│ Nodo B  │
└─────────┘
Arrastra desde: handle inferior de A
Suelta en: handle superior de B

Conexión Inversa (derecha → izquierda):
┌─────────┐         ┌─────────┐
│ Nodo B  │◀────────│ Nodo A  │
└─────────┘         └─────────┘
Arrastra desde: handle derecho de A
Suelta en: handle izquierdo de B
Luego invierte usando el panel de configuración
```

## 🎨 Indicadores Visuales

### Estados de las Conexiones:
- **Normal**: Color gris/azul (tema por defecto)
- **Hover**: Color rojo (#ef4444) y línea más gruesa
- **Seleccionada**: Color naranja (#f97316) y línea más gruesa
- **Animada**: Línea con animación de flujo

### Panel de Configuración de Conexión:
Cuando seleccionas una conexión, verás:

```
╔══════════════════════════════════╗
║  Configuración de Conexión       ║
╠══════════════════════════════════╣
║                                  ║
║  Dirección del Flujo             ║
║  ┌──────────┐  →  ┌──────────┐  ║
║  │ Origen   │ ──▶ │ Destino  │  ║
║  │ nodo-1   │     │ nodo-2   │  ║
║  └──────────┘     └──────────┘  ║
║                                  ║
║  [🔄 Invertir Dirección]         ║
║  [🗑️ Eliminar Conexión]          ║
║                                  ║
║  Información:                    ║
║  • ID: e1-12345                  ║
║  • Handle Origen: right          ║
║  • Handle Destino: left          ║
║  • Animado: Sí                   ║
╚══════════════════════════════════╝
```

## 📝 Información Técnica

### Estructura de una Conexión (Edge):
```javascript
{
  id: "e1",              // ID único de la conexión
  source: "nodo-1",      // ID del nodo origen
  target: "nodo-2",      // ID del nodo destino
  sourceHandle: "right", // Handle del nodo origen (right, bottom)
  targetHandle: "left",  // Handle del nodo destino (left, top)
  animated: true,        // Si tiene animación
  selected: false        // Si está seleccionada
}
```

### Archivos Modificados:
1. **[WorkflowStudioLive.jsx:643-653](src/WorkflowStudioLive.jsx#L643-L653)**: Estados para manejar la selección de conexiones
2. **[WorkflowStudioLive.jsx:685-690](src/WorkflowStudioLive.jsx#L685-L690)**: Handler para seleccionar conexiones
3. **[WorkflowStudioLive.jsx:869-899](src/WorkflowStudioLive.jsx#L869-L899)**: Funciones para invertir y eliminar conexiones
4. **[WorkflowStudioLive.jsx:1101-1104](src/WorkflowStudioLive.jsx#L1101-L1104)**: Aplicar estado de selección a las conexiones
5. **[WorkflowStudioLive.jsx:1277-1371](src/WorkflowStudioLive.jsx#L1277-L1371)**: Panel de configuración de conexiones
6. **[index.css:111-125](src/index.css#L111-L125)**: Estilos para hover y selección de conexiones

## 🔍 Casos de Uso

### Caso 1: Cambiar dirección de flujo de datos
```
Situación: Creaste una conexión de A → B pero necesitas B → A

Solución:
1. Click en la conexión entre A y B
2. Panel derecho aparece mostrando "A → B"
3. Click en "Invertir Dirección"
4. Ahora el flujo es "B → A"
```

### Caso 2: Crear un flujo circular
```
Situación: Necesitas que el flujo vaya A → B → C → A

Pasos:
1. Crear conexión A → B (arrastra de derecha de A a izquierda de B)
2. Crear conexión B → C (arrastra de derecha de B a izquierda de C)
3. Crear conexión C → A (arrastra de derecha de C a izquierda de A)
4. Si te equivocaste, selecciona la conexión e invierte la dirección
```

### Caso 3: Limpiar conexiones incorrectas
```
Situación: Tienes varias conexiones que ya no necesitas

Solución:
1. Click en la primera conexión
2. Click en "Eliminar Conexión" o presiona Delete
3. Repite para cada conexión a eliminar
```

## 💡 Tips y Mejores Prácticas

1. **Organización Visual**: Usa conexiones horizontales (izquierda→derecha) para flujos principales y verticales (arriba→abajo) para ramificaciones

2. **Validación**: Antes de ejecutar el workflow, verifica que todas las conexiones tengan la dirección correcta usando el panel de configuración

3. **Logs**: Cada cambio de dirección y eliminación se registra en los logs para tener trazabilidad

4. **Handles Múltiples**: Cada nodo tiene 4 handles (arriba, abajo, izquierda, derecha) para mayor flexibilidad

5. **Indicadores Visuales**:
   - Pasa el mouse sobre una conexión para ver si es clickeable (se pone roja)
   - Las conexiones seleccionadas se ponen naranjas
   - Las animaciones indican la dirección del flujo

## 🎯 Atajos de Teclado

- **Delete/Supr**: Eliminar conexión seleccionada
- **Click en conexión**: Seleccionar/Deseleccionar
- **Click en área vacía**: Deseleccionar todo
- **Arrastrar conexión**: Crear nueva conexión

## 🐛 Solución de Problemas

**P: La conexión no cambia de color al seleccionarla**
R: Asegúrate de hacer click directamente sobre la línea, no cerca de ella

**P: No puedo crear una conexión en cierta dirección**
R: Verifica que estés arrastrando desde un handle source (verde) a un handle target (azul)

**P: La dirección invertida no se ve correcta**
R: Recarga la página. El cambio es inmediato, pero si usas animaciones puede tardar en visualizarse

---

**Última actualización**: 2025-01-28
**Versión**: 1.0.0
