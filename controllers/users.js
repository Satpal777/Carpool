const UsersModel = require("../models/users");
var bcrypt = require('bcryptjs');
module.exports = {
    add_users: async (req, res) => {
        var bcrypt = require('bcryptjs');
        var salt = bcrypt.genSaltSync(10);
        var hash = bcrypt.hashSync(req.body.password, salt);

        let newusers = new UsersModel({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            mno: req.body.mno,
            password: hash,
            licenseno: req.body.licenseno,
            tmc: req.body.tmc
        });
        await newusers.save().then((newusers) => {
            res.send({ status: 200, msg: 'Data added successfully', user: newusers });
        }).catch((err) => {
            res.send(err);
        });
    },

    get_users: async (req, res) => {
        UsersModel.find().then((response) => {
            res.send({
                status: 200, resultFound: response.length,
                users: response
            });
        }).catch((err) => {
            res.send(err);
        });
    },

    get_user_by_email: (req, res) => {
        const user_email = req.body.email;
        const pass = req.body.password;
        UsersModel.findOne({ email: user_email }).then((response) => {
            try {
                if(bcrypt.compareSync(pass,response.password)){ 
                    valid=true
                }
                else{
                    valid= false
                }
                res.send({ status: 200,authenticated:valid ,resultFound: response.length, user: response });
            } catch (error) {
                res.send({status:400,message:"Error"})
            }
        }).catch((err) => {
            res.send({status:400,message:"Error"})
        });
    },

    get_user_by_id: (req, res) => {
        const usersId = req.query._id;
        UsersModel.findOne({ _id: usersId }).then((response) => {
            res.send({ status: 200, resultFound: response.length, users: response });
        }).catch((err) => {
            res.send(err);
        });
    },

    update_user_by_id: (req, res, next) => {
        const usersId = req.query._id;
        UsersModel.findByIdAndUpdate(usersId, { $set: req.body }).then((response) => {
            console.log(next)
            res.send({ status: 200, users: response })
        }).catch((err) => {
            console.log(next)
            res.send(err);
        });
    },
    delete_users: (req, res, next) => {
        const usersid = req.query._id;
        UsersModel.findByIdAndDelete(usersid).then((response) => {
            res.send({ status: 200, users: response });
        }).catch((err) => {
            res.send(err);
        });
    }
}