const User = require('../models/user')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')


exports.register = async (req, res) => {
    try {
        const user = new User(req.body)
        await user.save()

        await user.generateAuthToken()

        res.status(201).send(user) 
    } catch (e) {
        res.status(400).send(e)
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).send('User not found')
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).send('Wrong password')
        }

        await user.generateAuthToken()

        res.send(user)
    } catch (e) {
        res.status(500).send(e)
    }
}