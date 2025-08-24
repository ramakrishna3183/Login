const {defacult: mongoose} = require("mongoose");   

 const DBConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected successfully");
    } catch (error) {
        
    }
 }

 export default DBConnection