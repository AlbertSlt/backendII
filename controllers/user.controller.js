const getLandingController = (req, res) => {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return res.send(`Bienvenido ${req.user.email}`);
    }
    res.send('Logueate para acceder al sistema');
};

const getUserController = (req, res) => {
    if (!req.user) {
        return res.status(401).json({ status: "error", message: "No autorizado" });
    }

    res.json({
        status: "success",
        data: {
            email: req.user.email,
            role: req.user.role
        }
    });
};

export { getLandingController, getUserController };