1. Al recargar, en la terminal aparece a veces GET /favicon.ico. ¿Quién hace esa petición y qué le responde tu servidor?

Esa peticion la hace el navegador solo, sin que yo le diga nada, es para buscar el iconito que sale en la pestaña. Como mi servidor no tiene esa ruta le devuelve el 404 y ya.

2. Si escribes la hora directamente como valor dentro del objeto de rutas, siempre sale la misma. ¿Por qué ocurre?

Porque el objeto de rutas se crea una sola vez, cuando arranco el servidor, y la hora se calcula en ese momento y se queda guardada, por eso siempre sale la misma. Para que cambie hay que calcularla dentro de la funcion del createServer, que es la que se ejecuta en cada peticion.
