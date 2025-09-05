## Explicación técnica

Este proyecto permite ingresar un dato en `index.html` y guardarlo en el `localStorage` del navegador. Luego, al abrir `data.html`, el dato se recupera y se muestra automáticamente en pantalla.

Se utiliza:
- `localStorage.setItem("clave", valor)` para guardar el dato.
- `localStorage.getItem("clave")` para leerlo en otra vista.
- Bootstrap para mejorar la presentación visual del formulario y los textos.