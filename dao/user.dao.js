import userModel from "../models/user.model.js"


class UserDAO {
    static async createUser(email, password) {
        const newUser = await userModel.create({
                    email,
                    password
                }) 
    } //static metodo de una clase que se puede llamar sin necesidad de instanciar la clase, es decir, UserDAO.createUser() en lugar de new UserDAO().createUser()
}

export default UserDAO