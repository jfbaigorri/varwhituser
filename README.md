# VAP Terreno · Demo de usuarios

Prototipo independiente para mostrar el ingreso con cuentas y un panel por rol. Los nombres identifican cuentas ficticias de demostración. La clave compartida está en el código público. Usa exclusivamente datos de prueba.

## Cuentas

Todas usan la clave `DemoVAP26`.

| Usuario | Rol | Evaluaciones que aparecen en el panel |
| --- | --- | --- |
| `colin` | Colin Mulder · Evaluador | Las asignadas a Colin |
| `jorge` | Jorge Baigorri · Evaluador | Las asignadas a Jorge |
| `brett` | Brett Hafemann · Evaluador | Las asignadas a Brett |
| `chris` | Chris Rohde · Evaluador | Las asignadas a Chris |
| `supervisor` | Supervisor demo | Todas las guardadas en el navegador |

Las evaluaciones quedan en un almacenamiento local separado de la app original. Cada navegador tiene su propia copia. El supervisor ve las evaluaciones guardadas en ese mismo navegador.

## Publicar en un repositorio separado

1. Crea un repositorio nuevo y sube el contenido descomprimido a la raíz de `main`. Deja `index.html` y `.nojekyll` en la raíz.
2. En el nuevo repositorio, abre **Settings → Pages** y selecciona **Deploy from a branch → main → /(root)**.
3. Abre el enlace que aparece en **Settings → Pages** cuando termine la publicación.

## Demostrar los roles

1. Entra como `supervisor` e importa `evaluaciones-demo.json` desde **Importar respaldo**. Aparecerán ocho evaluaciones ficticias, dos por evaluador.
2. Cierra sesión y vuelve a entrar como `jorge` en el mismo navegador. Verás dos evaluaciones asignadas a Jorge. Una incluye imágenes ilustrativas y una nota de voz.
3. Crea una evaluación para comprobar que el campo **Evaluador** se asigna a la cuenta activa.
4. Vuelve a entrar como supervisor para ver el conjunto.

Para probar en local, ejecuta `python3 -m http.server 8080 --bind 127.0.0.1` desde la raíz y abre http://127.0.0.1:8080/.
