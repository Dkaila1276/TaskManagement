const userModel = require("../models/User");
const bcrypt = require("bcryptjs");

const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
};

exports.createUser = async (reqbody) => {
    try {

        let { name, email, password } = reqbody;
        const hashedPassword = await hashPassword(password, 10);

        let userCreate = await userModel.create({ name, email, password: hashedPassword });
        return userCreate;

    } catch (error) {
        console.log("Error : ", error);
    }
};

exports.findUniqueUser = async (email) => {
    try {
        let user = await userModel.findOne({ email : email });
            if (!user) {
                return false;
            }
            return user;
        } catch (error) {
            console.log("Error : ", error);
        }
}

exports.login = async (email) => {
    try {
        const data = await userModel.findOne({ email: email });
        return data;
    } catch (error) {
        throw error
    }
}