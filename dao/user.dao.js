import userModel from "../models/user.model.js"

class UserDAO {
    static async createUser(userData) {
        return await userModel.create({
            role: "user",
            ...userData
        });
    }
    static async getUserByEmail(email) {
        return await userModel.findOne({ email }).lean()
    }

    static async findOrCreateUser(email) {
        const user = await UserDAO.getUserByEmail(email)
        if (user) {
            return user
        } else {
            return await UserDAO.createUser({ email, password: null, authMethod: 'github' })
        }
    }

    static async getUserById(id) {
        return await userModel.findById(id).lean()
    }
}

export default UserDAO