import mongoose from "mongoose";

const connectToDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("Succesfully connected to database! ✅");
    } catch(err) {
        console.error(`Could not connect to database ${err.message}`);
    }
};

export default connectToDatabase;