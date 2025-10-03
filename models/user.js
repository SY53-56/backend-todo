const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose');

const UserSchema = new Schema({
    username: { type: String, required: true },  // add username
    email: { type: String, required: true }
});

// This adds username, hash and salt fields and methods for password management
UserSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', UserSchema);
