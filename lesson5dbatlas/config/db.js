const mongoose = require("mongoose");

const connectDB = async()=>{
    try{
        // Conection options for better reliability with MongoDB Atlas
        // https://wwww.mongodb.com > Resources Menu > Documentation > Client Libraries > Node.js > Node.js Driver > Connect > Connection Options
        const options = {
            serverSelectionTimeoutMS: 5000, // timeout after 5s instead of 30s
            socketTimeoutMS: 45000,         // Close sokets after 45s of inactivity
            maxPoolSize: 10             // Maintain up to 10 socket connection Default 100
        };

        await mongoose.connect(process.env.MONGO_URI,options);

        console.log("MongoDB Connected");
    }catch(error){
        console.error("MongoDB Connection Error: ",error.message);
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

// Development 5 - 10           Small Request
// Small Production 10 - 20     Less Users
// Medium Production 50 - 100   < 10000 Users
// Hight Traffic App 100 - 500   100000 Users


// = Request Connection User

// => ခြင်းဖုန်းဥပမာ - အရင်တုန်းကအိမ်တစ်အိမ်မှာကြိုးဖုန်းတစ်လုံးစီပဲရှိတယ်။ မိသားစုအကုန်လုံးမျှသုံးတယ်။ တစ်ကြိမ်မှာတော့တစ်ယောက်ပဲသုံးလို့ရ။
// One Connection - Many Users
// One User at a time 