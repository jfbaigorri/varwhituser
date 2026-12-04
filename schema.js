const schema = {
  "fields": [
    {"label": "Distribuidor/Fabricante (OEM)", "cell": "A6", "kind": "text"},
    {"label": "Instalador/Mantenedor", "cell": "D6", "kind": "text"},
    {"label": "Fecha de Instalación/Mant.", "cell": "F6", "kind": "date"},
    {"label": "Usuario Final", "cell": "I6", "kind": "text"},
    {"label": "Fecha de Evaluación", "cell": "A9", "kind": "date"},
    {"label": "Evaluador", "cell": "C9", "kind": "text"},
    {"label": "Próxima Fecha de Evaluación", "cell": "H9", "kind": "date"},
    {"label": "Marca de la Máquina", "cell": "A12", "kind": "text"},
    {"label": "Modelo Máquina", "cell": "C12", "kind": "text"},
    {"label": "Número de Máquina", "cell": "E12", "kind": "text"},
    {"label": "FRA Disponible", "cell": "A17", "kind": "text"},
    {"label": "Número FRA", "cell": "C17", "kind": "text"},
    {"label": "Número de Plano", "cell": "E17", "kind": "text"},
    {"label": "Tipo de Panel", "cell": "C19", "kind": "text"},
    {"label": "Tipo Sistema Agente", "cell": "G19", "kind": "text"},
    {"label": "Actuación Manual", "cell": "K19", "kind": "text"},
    {"label": "Tipo de Agente A", "cell": "D21", "kind": "text"},
    {"label": "Tipo de Agente B", "cell": "J21", "kind": "text"},
    {"label": "Tamaño del Tanque del Agente A", "cell": "D22", "kind": "text"},
    {"label": "Tamaño del Tanque del Agente B", "cell": "J22", "kind": "text"},
    {"label": "Cant. Tanques del Agente A", "cell": "D23", "kind": "number"},
    {"label": "Cant. Tanques del Agente B", "cell": "J23", "kind": "number"},
    {"label": "Cant. Boquillas del Agente A", "cell": "D24", "kind": "number"},
    {"label": "Cant. Boquillas del Agente B", "cell": "J24", "kind": "number"},
    {"label": "Cantidad de EMA", "cell": "C26", "kind": "number"},
    {"label": "Cantidad de (P)MA", "cell": "C27", "kind": "number"},
    {"label": "Dispositivos Presostato", "cell": "D30", "kind": "text"}
  ],
  "groups": [
    {
      "title": "Tanques y agente",
      "units": [
        [
          {"label": "Tamaño del tanque", "cell": "B39", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C39", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D39", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F39", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H39", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J39", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L39", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B51", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D51", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F51", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H51", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J51", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B66", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D66", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F66", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H66", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J66", "kind": "check", "part": ""}
        ],
        [
          {"label": "Tamaño del tanque", "cell": "B40", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C40", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D40", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F40", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H40", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J40", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L40", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B52", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D52", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F52", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H52", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J52", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B67", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D67", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F67", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H67", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J67", "kind": "check", "part": ""}
        ],
        [
          {"label": "Tamaño del tanque", "cell": "B41", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C41", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D41", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F41", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H41", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J41", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L41", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B53", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D53", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F53", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H53", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J53", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B68", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D68", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F68", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H68", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J68", "kind": "check", "part": ""}
        ],
        [
          {"label": "Tamaño del tanque", "cell": "B42", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C42", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D42", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F42", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H42", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J42", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L42", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B54", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D54", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F54", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H54", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J54", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B69", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D69", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F69", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H69", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J69", "kind": "check", "part": ""}
        ],
        [
          {"label": "Tamaño del tanque", "cell": "B43", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C43", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D43", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F43", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H43", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J43", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L43", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B55", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D55", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F55", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H55", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J55", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B70", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D70", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F70", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H70", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J70", "kind": "check", "part": ""}
        ],
        [
          {"label": "Tamaño del tanque", "cell": "B44", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C44", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D44", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F44", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H44", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J44", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L44", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B56", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D56", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F56", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H56", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J56", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B71", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D71", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F71", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H71", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J71", "kind": "check", "part": ""}
        ],
        [
          {"label": "Tamaño del tanque", "cell": "B45", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C45", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D45", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F45", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H45", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J45", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L45", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B57", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D57", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F57", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H57", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J57", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B72", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D72", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F72", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H72", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J72", "kind": "check", "part": ""}
        ],
        [
          {"label": "Tamaño del tanque", "cell": "B46", "kind": "text", "part": ""},
          {"label": "¿estádo hidrostático del tanque vigente?", "cell": "C46", "kind": "check", "part": ""},
          {"label": "¿El tanque está libre de daños físicos o corrosión?", "cell": "D46", "kind": "check", "part": ""},
          {"label": "¿Sin señales de fuga o descarga?", "cell": "F46", "kind": "check", "part": ""},
          {"label": "¿El nivel de agente está correcto?", "cell": "H46", "kind": "check", "part": ""},
          {"label": "¿La tapa de llenado está asegurada?", "cell": "J46", "kind": "check", "part": ""},
          {"label": "¿El empaque de la tapa de llenado está presente?", "cell": "L46", "kind": "check", "part": ""},
          {"label": "¿Conexión del disco de ruptura está asegurada?", "cell": "B58", "kind": "check", "part": ""},
          {"label": "¿Tanque y soporte libres de interferencia con partes móviles?", "cell": "D58", "kind": "check", "part": ""},
          {"label": "¿Orientación correcta?", "cell": "F58", "kind": "check", "part": ""},
          {"label": "¿Los soportes del tanque están asegurados?", "cell": "H58", "kind": "check", "part": ""},
          {"label": "¿Soporte del tanque montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "J58", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están presentes?", "cell": "B73", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están legibles?", "cell": "D73", "kind": "check", "part": ""},
          {"label": "¿Las etiquetas del tanque están correctas?", "cell": "F73", "kind": "check", "part": ""},
          {"label": "¿La Etiqueta de servicio está presente?", "cell": "H73", "kind": "check", "part": ""},
          {"label": "¿La etiqueta de servicio está vigente?", "cell": "J73", "kind": "check", "part": ""}
        ]
      ],
      "comment": "A78",
      "quantity": "tanques"
    },
    {
      "title": "Distribución · Conexiones y mangueras",
      "units": [
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B97", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D97", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F97", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H97", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J97", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B109", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D109", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F109", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H109", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J109", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B98", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D98", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F98", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H98", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J98", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B110", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D110", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F110", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H110", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J110", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B99", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D99", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F99", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H99", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J99", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B111", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D111", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F111", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H111", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J111", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B100", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D100", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F100", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H100", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J100", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B112", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D112", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F112", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H112", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J112", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B101", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D101", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F101", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H101", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J101", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B113", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D113", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F113", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H113", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J113", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B102", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D102", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F102", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H102", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J102", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B114", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D114", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F114", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H114", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J114", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B103", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D103", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F103", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H103", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J103", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B115", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D115", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F115", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H115", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J115", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Manguera libre de daños visibles o deterioro?", "cell": "B104", "kind": "check", "part": ""},
          {"label": "¿Tendido de la manguera evita bordes afilados, puntos de pellizco o abrasión?", "cell": "D104", "kind": "check", "part": ""},
          {"label": "¿Mangueras aseguradas a intervalos regulares?", "cell": "F104", "kind": "check", "part": ""},
          {"label": "¿Mangueras libres de componentes móviles?", "cell": "H104", "kind": "check", "part": ""},
          {"label": "¿Conexiones seguras y ajustadas?", "cell": "J104", "kind": "check", "part": ""},
          {"label": "¿Las mangueras no están sujetas a componentes de servicio desmontables?", "cell": "B116", "kind": "check", "part": ""},
          {"label": "¿Se utilizan los accesorios y conexiones correctos?", "cell": "D116", "kind": "check", "part": ""},
          {"label": "¿Tees y conexiones aseguradas sin movimiento ni tensión?", "cell": "F116", "kind": "check", "part": ""},
          {"label": "¿Mangueras protegidas en puntos de paso?", "cell": "H116", "kind": "check", "part": ""},
          {"label": "¿Las longitudes de mangueras y tuberías están dentro de los límites permitidos?", "cell": "J116", "kind": "check", "part": ""}
        ]
      ],
      "comment": "A123",
      "quantity": "tanques"
    },
    {
      "title": "Sistema de gas propulsor",
      "units": [
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B158", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D158", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F158", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H158", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J158", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L158", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B170", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D170", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F170", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H170", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J170", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B185", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D185", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F185", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H185", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J185", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B159", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D159", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F159", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H159", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J159", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L159", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B171", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D171", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F171", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H171", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J171", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B186", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D186", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F186", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H186", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J186", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B160", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D160", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F160", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H160", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J160", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L160", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B172", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D172", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F172", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H172", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J172", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B187", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D187", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F187", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H187", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J187", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B161", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D161", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F161", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H161", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J161", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L161", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B173", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D173", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F173", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H173", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J173", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B188", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D188", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F188", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H188", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J188", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B162", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D162", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F162", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H162", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J162", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L162", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B174", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D174", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F174", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H174", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J174", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B189", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D189", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F189", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H189", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J189", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B163", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D163", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F163", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H163", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J163", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L163", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B175", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D175", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F175", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H175", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J175", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B190", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D190", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F190", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H190", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J190", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B164", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D164", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F164", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H164", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J164", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L164", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B176", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D176", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F176", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H176", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J176", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B191", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D191", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F191", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H191", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J191", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿La manguera está conectada entre el tanque de propelente y el tanque?", "cell": "B165", "kind": "check", "part": ""},
          {"label": "¿La manguera está libre de daños visibles o deterioro?", "cell": "D165", "kind": "check", "part": ""},
          {"label": "¿La ruta de manguera evita bordes, pellizcos o abrasión?", "cell": "F165", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están aseguradas a intervalos regulares?", "cell": "H165", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes móviles?", "cell": "J165", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están libres de componentes desmontables?", "cell": "L165", "kind": "check", "part": ""},
          {"label": "¿Las mangueras están protegidas en los puntos de paso a través de mamparos y paneles?", "cell": "B177", "kind": "check", "part": ""},
          {"label": "¿Longitud de las mangueras dentro de los límites permitidos?", "cell": "D177", "kind": "check", "part": ""},
          {"label": "¿Las fundas contra fuego están en áreas de alta temperatura?", "cell": "F177", "kind": "check", "part": ""},
          {"label": "¿Las conexiones están seguras y ajustadas?", "cell": "H177", "kind": "check", "part": ""},
          {"label": "¿Soporte del cartucho montado sin esfuerzo excesivo?", "cell": "J177", "kind": "check", "part": ""},
          {"label": "¿El soporte del cartucho está asegurado?", "cell": "B192", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "D192", "kind": "check", "part": ""},
          {"label": "¿El cartucho está montado de forma segura en el soporte?", "cell": "F192", "kind": "check", "part": ""},
          {"label": "¿El cartucho está correctamente asegurado en el PAD?", "cell": "H192", "kind": "check", "part": ""},
          {"label": "¿Preventor de cartuchos instalado?", "cell": "J192", "kind": "check", "part": ""}
        ]
      ],
      "comment": "A196",
      "quantity": "tanques"
    },
    {
      "title": "Activación manual (neumática)",
      "units": [
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B215", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D215", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F215", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H215", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J215", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L215", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B228", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D228", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F228", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H228", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J228", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L228", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B216", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D216", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F216", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H216", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J216", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L216", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B229", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D229", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F229", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H229", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J229", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L229", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B217", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D217", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F217", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H217", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J217", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L217", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B230", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D230", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F230", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H230", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J230", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L230", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B218", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D218", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F218", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H218", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J218", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L218", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B231", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D231", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F231", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H231", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J231", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L231", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B219", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D219", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F219", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H219", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J219", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L219", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B232", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D232", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F232", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H232", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J232", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L232", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B220", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D220", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F220", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H220", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J220", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L220", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B233", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D233", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F233", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H233", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J233", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L233", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B221", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D221", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F221", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H221", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J221", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L221", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B234", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D234", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F234", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H234", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J234", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L234", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación del actuador manual es accesible?", "cell": "B222", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está instalado sobre la ruta de escape del operador?", "cell": "D222", "kind": "check", "part": ""},
          {"label": "¿El actuador manual está montado correctamente?", "cell": "F222", "kind": "check", "part": ""},
          {"label": "¿El actuador manual y soporte está protegido contra daños físicos?", "cell": "H222", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J222", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad instalado e intacto?", "cell": "L222", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está asegurado?", "cell": "B235", "kind": "check", "part": ""},
          {"label": "¿El actuador está asegurado en el soporte?", "cell": "D235", "kind": "check", "part": ""},
          {"label": "¿El soporte del actuador está montado sin esfuerzo excesivo?", "cell": "F235", "kind": "check", "part": ""},
          {"label": "¿El cartucho está libre de daños físicos o corrosión?", "cell": "H235", "kind": "check", "part": ""},
          {"label": "¿El cartucho está instalado correctamente y asegurado?", "cell": "J235", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L235", "kind": "check", "part": ""}
        ]
      ],
      "comment": "A241",
      "quantity": "manual"
    },
    {
      "title": "Activación EMA",
      "units": [
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B276", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D276", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F276", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H276", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J276", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L276", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B288", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D288", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F288", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H288", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J288", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L288", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B277", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D277", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F277", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H277", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J277", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L277", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B289", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D289", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F289", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H289", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J289", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L289", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B278", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D278", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F278", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H278", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J278", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L278", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B290", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D290", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F290", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H290", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J290", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L290", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B279", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D279", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F279", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H279", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J279", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L279", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B291", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D291", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F291", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H291", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J291", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L291", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B280", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D280", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F280", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H280", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J280", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L280", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B292", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D292", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F292", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H292", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J292", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L292", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B281", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D281", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F281", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H281", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J281", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L281", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B293", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D293", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F293", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H293", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J293", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L293", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B282", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D282", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F282", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H282", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J282", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L282", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B294", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D294", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F294", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H294", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J294", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L294", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Ubicación de la EMA está accesible?", "cell": "B283", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada a lo largo de la ruta de evacuación?", "cell": "D283", "kind": "check", "part": ""},
          {"label": "¿La EMA está montada correctamente?", "cell": "F283", "kind": "check", "part": ""},
          {"label": "¿EMA y soporte están protegidos contra daños físicos?", "cell": "H283", "kind": "check", "part": ""},
          {"label": "¿El pasador de seguridad está instalado?", "cell": "J283", "kind": "check", "part": ""},
          {"label": "¿Sello de seguridad está instalado e intacto?", "cell": "L283", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está asegurado?", "cell": "B295", "kind": "check", "part": ""},
          {"label": "¿La EMA está asegurado en el soporte?", "cell": "D295", "kind": "check", "part": ""},
          {"label": "¿El soporte de la EMA está montado sin esfuerzo excesivo?", "cell": "F295", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está conectado?", "cell": "H295", "kind": "check", "part": ""},
          {"label": "¿El cable de la EMA está asegurado y protegido?", "cell": "J295", "kind": "check", "part": ""},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "L295", "kind": "check", "part": ""}
        ]
      ],
      "comment": "A303",
      "quantity": "ema"
    },
    {
      "title": "Panel SC‑N / MP‑N",
      "units": [
        [
          {"label": "¿Soporte del panel montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "A338", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 1 de 3)"},
          {"label": "¿Soporte del panel está protegido contra daños físicos?", "cell": "C338", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 1 de 3)"},
          {"label": "¿El PAD y soporte del panel están protegidos contra daños físicos?", "cell": "E338", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 1 de 3)"},
          {"label": "¿Módulo de control están visible y accesible para el operador?", "cell": "G338", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 1 de 3)"},
          {"label": "¿El botón \"Push To Activate\" (Presionar para Activar) está accesible?", "cell": "I338", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 1 de 3)"},
          {"label": "¿El PAD está accesible para el operador?", "cell": "K338", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 1 de 3)"},
          {"label": "¿Cableado de detección conectado correctamente?", "cell": "A343", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 2 de 3)"},
          {"label": "¿Cableado de detección asegurado a intervalos regulares?", "cell": "C343", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 2 de 3)"},
          {"label": "¿Cableado libre de bordes, abrasión y pellizcos?", "cell": "E343", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 2 de 3)"},
          {"label": "¿Cableado de detección protegido contra calor excesivo?", "cell": "G343", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 2 de 3)"},
          {"label": "¿EOL conectado correctamente?", "cell": "I343", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 2 de 3)"},
          {"label": "¿EOL lejos de componentes desmontables o móviles?", "cell": "K343", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 2 de 3)"},
          {"label": "¿Empalmes conectados y soportados?", "cell": "A348", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 3 de 3)"},
          {"label": "¿Empalmes lejos de calor excesivo?", "cell": "C348", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 3 de 3)"},
          {"label": "¿Manguera de activación conectada correctamente?", "cell": "E348", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 3 de 3)"},
          {"label": "¿Cartucho libre de daños físicos o corrosión?", "cell": "G348", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 3 de 3)"},
          {"label": "¿Cartucho correctamente asegurado en el PAD?", "cell": "I348", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 3 de 3)"},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "K348", "kind": "check", "part": "SC‑N / MP‑N Compartido (Parte 3 de 3)"},
          {"label": "¿PAD instalado correctamente?", "cell": "A362", "kind": "check", "part": "Solo SC‑N"},
          {"label": "¿Cable del PAD está conectado?", "cell": "C362", "kind": "check", "part": "Solo SC‑N"},
          {"label": "¿Motor de gas instalado?", "cell": "A367", "kind": "check", "part": "Solo MP‑N"},
          {"label": "¿Cable del motor de gas conectado?", "cell": "C367", "kind": "check", "part": "Solo MP‑N"},
          {"label": "¿Fecha del motor de gas vigente?", "cell": "E367", "kind": "check", "part": "Solo MP‑N"},
          {"label": "¿PAD instalado correctamente?", "cell": "G367", "kind": "check", "part": "Solo MP‑N"},
          {"label": "¿Cable del PAD conectado?", "cell": "I367", "kind": "check", "part": "Solo MP‑N"}
        ]
      ],
      "comment": "A376",
      "quantity": ""
    },
    {
      "title": "Panel Checkfire",
      "units": [
        [
          {"label": "¿Soporte del panel montado en una estructura adecuada de la máquina sin esfuerzo excesivo?", "cell": "A394", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 1 de 3)"},
          {"label": "¿El soporte del panel está protegido contra daños físicos?", "cell": "C394", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 1 de 3)"},
          {"label": "¿El módulo de control/pantalla están visible y accesible para el operador?", "cell": "E394", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 1 de 3)"},
          {"label": "¿El botón \"Presionar para Activar\" es  accesible?", "cell": "G394", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 1 de 3)"},
          {"label": "¿El circuito de pantalla está conectado correctamente?", "cell": "I394", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 1 de 3)"},
          {"label": "¿El circuito de detección está conectado correctamente?", "cell": "K394", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 1 de 3)"},
          {"label": "¿Cableado de detección asegurado a intervalos regulares?", "cell": "A399", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 2 de 3)"},
          {"label": "¿Cableado libre de bordes, abrasión y pellizcos?", "cell": "C399", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 2 de 3)"},
          {"label": "¿Cableado de detección protegido contra calor excesivo?", "cell": "E399", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 2 de 3)"},
          {"label": "¿Los empalmes están conectados y soportados?", "cell": "G399", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 2 de 3)"},
          {"label": "¿Los empalmes están lejos de calor excesivo?", "cell": "I399", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 2 de 3)"},
          {"label": "¿EOL conectado correctamente?", "cell": "K399", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 2 de 3)"},
          {"label": "¿Alimentación principal conectada?", "cell": "A404", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 3 de 3)"},
          {"label": "¿Circuito de liberación y descarga están conectados correctamente?", "cell": "C404", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 3 de 3)"},
          {"label": "¿Cable de alimentación con fusible instalado?", "cell": "E404", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 3 de 3)"},
          {"label": "¿Cables asegurados a intervalos regulares?", "cell": "G404", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 3 de 3)"},
          {"label": "¿Cables protegidos contra calor, abrasión o daños?", "cell": "I404", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 3 de 3)"},
          {"label": "¿La etiqueta \"En Caso de Incendio\" está presente y legible?", "cell": "K404", "kind": "check", "part": "Checkfire 110 / 210 Compartido (Parte 3 de 3)"},
          {"label": "¿Soporte ICM montado sin esfuerzo excesivo?", "cell": "A415", "kind": "check", "part": "Checkfire 210 Solamente (Parte 1 de 2)"},
          {"label": "¿ICM protegido contra lavado a presión o limpieza con vapor?", "cell": "C415", "kind": "check", "part": "Checkfire 210 Solamente (Parte 1 de 2)"},
          {"label": "¿Cables del ICM soportados para evitar tensión en los conectores?", "cell": "E415", "kind": "check", "part": "Checkfire 210 Solamente (Parte 1 de 2)"},
          {"label": "¿Batería interna está dentro del rango aceptable?", "cell": "G415", "kind": "check", "part": "Checkfire 210 Solamente (Parte 1 de 2)"},
          {"label": "¿ICM programado para la marca y modelo correctos de la máquina?", "cell": "I415", "kind": "check", "part": "Checkfire 210 Solamente (Parte 1 de 2)"},
          {"label": "¿Circuito de activación remota conectado correctamente?", "cell": "K415", "kind": "check", "part": "Checkfire 210 Solamente (Parte 1 de 2)"},
          {"label": "¿La retroalimentación del presostato está conectada?", "cell": "A420", "kind": "check", "part": "Checkfire 210 Solamente (Parte 2 de 2)"},
          {"label": "¿Cable del presostato asegurado?", "cell": "C420", "kind": "check", "part": "Checkfire 210 Solamente (Parte 2 de 2)"},
          {"label": "¿Relé/salida auxiliar conectados?", "cell": "E420", "kind": "check", "part": "Checkfire 210 Solamente (Parte 2 de 2)"},
          {"label": "¿Cables ICM asegurados a intervalos regulares?", "cell": "G420", "kind": "check", "part": "Checkfire 210 Solamente (Parte 2 de 2)"},
          {"label": "¿Cables del ICM protegidos contra calor excesivo?", "cell": "I420", "kind": "check", "part": "Checkfire 210 Solamente (Parte 2 de 2)"},
          {"label": "¿Cables del ICM protegidos contra abrasión o daños?", "cell": "K420", "kind": "check", "part": "Checkfire 210 Solamente (Parte 2 de 2)"}
        ]
      ],
      "comment": "A426",
      "quantity": ""
    },
    {
      "title": "Boquillas",
      "units": [
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B444", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D444", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F444", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H444", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J444", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L444", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B445", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D445", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F445", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H445", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J445", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L445", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B446", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D446", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F446", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H446", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J446", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L446", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B447", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D447", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F447", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H447", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J447", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L447", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B448", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D448", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F448", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H448", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J448", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L448", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B449", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D449", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F449", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H449", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J449", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L449", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B450", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D450", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F450", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H450", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J450", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L450", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B451", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D451", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F451", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H451", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J451", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L451", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B452", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D452", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F452", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H452", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J452", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L452", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B453", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D453", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F453", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H453", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J453", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L453", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B454", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D454", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F454", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H454", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J454", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L454", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B455", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D455", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F455", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H455", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J455", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L455", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B456", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D456", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F456", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H456", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J456", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L456", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B457", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D457", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F457", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H457", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J457", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L457", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B458", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D458", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F458", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H458", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J458", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L458", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B459", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D459", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F459", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H459", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J459", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L459", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B460", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D460", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F460", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H460", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J460", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L460", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B461", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D461", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F461", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H461", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J461", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L461", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B462", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D462", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F462", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H462", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J462", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L462", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B463", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D463", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F463", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H463", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J463", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L463", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B464", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D464", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F464", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H464", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J464", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L464", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B465", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D465", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F465", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H465", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J465", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L465", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B466", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D466", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F466", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H466", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J466", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L466", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B467", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D467", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F467", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H467", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J467", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L467", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B473", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D473", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F473", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H473", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J473", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L473", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B474", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D474", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F474", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H474", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J474", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L474", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B475", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D475", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F475", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H475", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J475", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L475", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B476", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D476", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F476", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H476", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J476", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L476", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B477", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D477", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F477", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H477", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J477", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L477", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B478", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D478", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F478", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H478", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J478", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L478", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B479", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D479", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F479", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H479", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J479", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L479", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B480", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D480", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F480", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H480", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J480", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L480", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B481", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D481", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F481", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H481", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J481", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L481", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B482", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D482", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F482", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H482", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J482", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L482", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B483", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D483", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F483", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H483", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J483", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L483", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B484", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D484", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F484", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H484", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J484", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L484", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B485", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D485", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F485", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H485", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J485", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L485", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B486", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D486", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F486", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H486", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J486", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L486", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B487", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D487", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F487", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H487", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J487", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L487", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B488", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D488", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F488", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H488", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J488", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L488", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B489", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D489", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F489", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H489", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J489", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L489", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B490", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D490", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F490", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H490", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J490", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L490", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B491", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D491", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F491", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H491", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J491", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L491", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B492", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D492", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F492", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H492", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J492", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L492", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B493", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D493", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F493", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H493", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J493", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L493", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B494", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D494", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F494", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H494", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J494", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L494", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B495", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D495", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F495", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H495", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J495", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L495", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B496", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D496", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F496", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H496", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J496", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L496", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B503", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D503", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F503", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H503", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J503", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L503", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B504", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D504", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F504", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H504", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J504", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L504", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B505", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D505", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F505", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H505", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J505", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L505", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B506", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D506", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F506", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H506", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J506", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L506", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B507", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D507", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F507", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H507", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J507", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L507", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B508", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D508", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F508", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H508", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J508", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L508", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B509", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D509", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F509", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H509", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J509", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L509", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B510", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D510", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F510", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H510", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J510", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L510", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B511", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D511", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F511", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H511", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J511", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L511", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B512", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D512", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F512", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H512", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J512", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L512", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B513", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D513", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F513", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H513", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J513", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L513", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B514", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D514", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F514", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H514", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J514", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L514", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B515", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D515", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F515", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H515", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J515", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L515", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B516", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D516", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F516", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H516", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J516", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L516", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B517", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D517", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F517", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H517", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J517", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L517", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B518", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D518", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F518", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H518", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J518", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L518", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B519", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D519", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F519", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H519", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J519", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L519", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B520", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D520", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F520", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H520", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J520", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L520", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B521", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D521", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F521", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H521", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J521", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L521", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B522", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D522", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F522", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H522", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J522", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L522", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B523", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D523", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F523", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H523", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J523", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L523", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B524", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D524", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F524", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H524", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J524", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L524", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B525", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D525", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F525", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H525", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J525", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L525", "kind": "check", "part": ""}
        ],
        [
          {"label": "¿Soporte de boquilla montado sin esfuerzo excesivo?", "cell": "B526", "kind": "check", "part": ""},
          {"label": "¿Boquilla está posicionada para proporcionar una cobertura eficaz del área de riesgo?", "cell": "D526", "kind": "check", "part": ""},
          {"label": "¿Tipo de boquilla correcto instalado?", "cell": "F526", "kind": "check", "part": ""},
          {"label": "¿La boquilla está asegurada en el soporte?", "cell": "H526", "kind": "check", "part": ""},
          {"label": "¿El soporte de la boquilla está asegurado correctamente?", "cell": "J526", "kind": "check", "part": ""},
          {"label": "¿Salida de la boquilla libre de obstrucciones y con tapa de protección instalada?", "cell": "L526", "kind": "check", "part": ""}
        ]
      ],
      "comment": "A533",
      "quantity": "boquillas"
    }
  ],
  "closing": [
    {"label": "Hallazgos", "cell": "A584", "kind": "note"},
    {"label": "Observaciones", "cell": "A588", "kind": "note"},
    {"label": "Mejoras", "cell": "A591", "kind": "note"}
  ]
};
