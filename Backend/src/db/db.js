const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URL)
        .then(() => {
            console.log("DB connected successfuly");
        })
        .catch((err) => {
            console.log("faild to connect DB connect", err.message);
        })
}

module.exports = connectDB