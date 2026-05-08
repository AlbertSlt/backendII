const authorization = (role) => {
    return async (req, res, next) => {
        // Validación de identidad previa (401)
        if (!req.user) {
            return res.status(401).json({ 
                status: "error", 
                message: "No autenticado: Inicie sesión para continuar" 
            });
        }

        // Validación de permisos por rol (403)
        if (req.user.role !== role) {
            return res.status(403).json({ 
                status: "error", 
                message: `Acceso denegado: se requiere rol de ${role}` 
            });
        }

        next();
    };
};

export default authorization;