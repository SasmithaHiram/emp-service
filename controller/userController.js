import User from 'models/User'
import bcrypt from 'bcrypt'
import connectToDatabase from "../db/db";

const userRegister = async () => {
    connectToDatabase()
    try {
        const hashPassword = await bcrypt.hash("admin", 100)
        const newUser = new User({
            "name": "admin",
            "email": "admin@gmail.com",
            "password": hashPassword,
            "role": "admin"
        })
        await newUser.save()
    } catch (err) {
        console.log(err)
    }

}

export default userRegister()