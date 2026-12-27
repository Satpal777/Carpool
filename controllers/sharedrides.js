const SharedRidesModel = require("../models/sharedRides");

module.exports = {
    add_sharedride: async (req, res) => {
        let newride = new SharedRidesModel({
            rid:req.body.rid,
            did:req.body.did,
            pid:req.body.pid,
            dmno:req.body.dmno,
            pmno:req.body.pmno,
            dname:req.body.dname,
            pname:req.body.pname,
            dmail:req.body.dmail,
            pmail:req.body.pmail
        });
        await newride.save().then((newride) => {
            res.send({status: 200, msg: 'Data added successfully', ride: newride });
        }).catch((err) => {
            res.send({status: 400, msg: 'Error'});
        });
    },

    get_sharedrides: async (req, res) => {
        SharedRidesModel.find().then((response) => {
            res.send({
                status: 200, resultFound: response.length,
                rides: response
            });
        }).catch((err) => {
            res.send(err);
        });
    },

    get_sharedride_by_id: (req, res) => {
        const ridesId = req.query._id;
        SharedRidesModel.findOne({ _id: ridesId }).then((response) => {
            res.send({ status: 200,resultFound: response.length,rides: response });
        }).catch((err) => {
            res.send(err);
        });
    },

    get_sharedrides_by_rid: (req, res) => {
        const rideId = req.query.rid;
        SharedRidesModel.find({ rid: rideId }).then((response) => {
            res.send({ status: 200,resultFound: response.length, rides: response });
        }).catch((err) => {
            res.send(err);
        });
    },

    get_sharedrides_by_pid: (req, res) => {
        const pId = req.query.pid;
        SharedRidesModel.find({ pid: pId }).then((response) => {
            res.send({ status: 200,resultFound: response.length, rides: response });
        }).catch((err) => {
            res.send(err);
        });
    },


    delete_sharedride: (req, res) => {
        const rideid = req.query._id;
        SharedRidesModel.findByIdAndDelete(rideid).then((response) => {
            res.send({ status: 200, rides: response });
        }).catch((err) => {
            res.send(err);
        });
    }

}