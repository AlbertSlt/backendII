class AuthError extends Error { //Error es una clase nativa de JS que se utiliza para crear errores personalizados
    constructor(message, code) {
        super(message) //super es una función que se utiliza para llamar al constructor de la clase padre (Error)
        this.code = code || 401 //agregamos una propiedad code para identificar el tipo de error
    }
}

export default AuthError