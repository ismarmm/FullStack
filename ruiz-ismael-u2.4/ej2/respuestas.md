1. Al cargar / aparecen dos peticiones en la terminal. ¿Cuáles son y por qué?

Salen GET / y GET /estilos.css. El navegador pide primero la pagina y cuando la lee ve que tiene enlazado un css, asi que lo pide aparte en otra peticion. Cada cosa que necesita la pide por separado.

2. Imagina que tienes que servir un vídeo de 500 MB. ¿Qué problema tendría fs.readFile y qué alternativa de las vistas en clase usarías?

Que readFile se carga el fichero entero en la memoria antes de mandarlo y con 500 MB es una barbaridad, mas si entra mucha gente a la vez. Lo mejor seria usar streams (createReadStream), que van mandando el video poco a poco sin cargarlo todo.
