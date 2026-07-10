const mongoose = require("mongoose");

const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/nodejsmvcl3");

        console.log("MongoDB Connected");
    }catch(error){
        console.error("MongoDB Connection Error: ",error.message());
        process.exit(1);
    }
}

module.exports = connectDB;

// mongodb://rootadmin:mongodbcloud123@127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.3

// MONgoDB Connection
// mongod --version

// C:\Program Files\MongoDB\Server\8.0\bin>mongod --version
// db version v8.0.10
// Build Info: {
//     "version": "8.0.10",
//     "gitVersion": "9d03076bb2d5147d5b6fe381c7118b0b0478b682",
//     "modules": [],
//     "allocator": "tcmalloc-gperf",
//     "environment": {
//         "distmod": "windows",
//         "distarch": "x86_64",
//         "target_arch": "x86_64"
//     }
// }

// Start the MongoDB Service
// sudo systemctl start mongod

// (option) Enable Auto-start
// sudo systemctl enable mongod

// Verify the service is running 
// sudo systemctl status mongod
// mongosh

// Restart service
// sudo systemctl restart mongod

// Stop Service
// sudo systemctl stop mongod

// mongosh