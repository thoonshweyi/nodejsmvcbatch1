const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");

const {isAuth,isAdmin} = require("../middlewares/authMiddleware");

// All student routes require authentication
// router.use(isAuth);

// student route
// router.get("/",studentController.index);
// router.get("/create",studentController.create);
// router.post("/",studentController.store);
// router.get("/:id",studentController.show);
// router.get("/:id/edit",studentController.edit);
// router.put("/:id",studentController.update);
// router.delete("/:id",studentController.destroy);

router.get("/",isAuth,studentController.index); // login user can view
router.get("/create",isAdmin,studentController.create); // admin only
router.post("/",isAdmin,studentController.store);
router.get("/:id",isAuth,studentController.show);
router.get("/:id/edit",isAdmin,studentController.edit);
router.put("/:id",isAdmin,studentController.update);
router.delete("/:id",isAdmin,studentController.destroy);


module.exports = router;

// express.Router() ဆိုတာ mini Express application တစ်ခုလိုအလုပ်လုပ်တဲ့ routing object ဖြစ်ပါတယ်။ Route တွေကို file ခွဲရေးဖို့ အသုံးပြုတာဖြစ်ပြီး code ကို clean ဖြစ်စေပါတယ်။

// သင့် code ကိုကြည့်ရအောင်။

// const express = require("express");

// const router = express.Router();

// ဒီနေရာမှာ

// express.Router()

// က Router object တစ်ခုကို create လုပ်ပေးပါတယ်။

// အဲဒီ router ထဲမှာ route တွေကို သတ်မှတ်နိုင်ပါတယ်။

// router.get("/", studentController.index);
// router.get("/create", studentController.create);
// router.post("/", studentController.store);
// ဘာကြောင့် Router သုံးရတာလဲ?

// Router မသုံးဘဲ route အားလုံးကို app.js ထဲမှာရေးမယ်ဆိုရင်

// const express = require("express");
// const app = express();

// app.get("/", ...);
// app.get("/students", ...);
// app.get("/students/create", ...);
// app.post("/students", ...);
// app.get("/teachers", ...);
// app.post("/teachers", ...);
// app.get("/courses", ...);

// Project ကြီးလာရင်

// Route ရာချီရှိလာမယ်
// File တစ်ခုတည်းကြီးဖြစ်မယ်
// Maintain လုပ်ရခက်လာမယ်

// ဒါကြောင့် Router ကိုအသုံးပြုပါတယ်။

// Router ကို file ခွဲရေး
// studentRoutes.js
// const router = express.Router();

// router.get("/", ...);
// router.get("/create", ...);
// router.post("/", ...);

// module.exports = router;
// app.js
// const studentRoutes = require("./routes/studentRoutes");

// app.use("/students", studentRoutes);

// Express က

// /students

// ဆိုတဲ့ prefix ကို Router ထဲက route တွေနဲ့ ပေါင်းပေးပါတယ်။

// Route Mapping

// Router ထဲမှာ

// router.get("/");

// ရှိရင်

// GET /students

// ဖြစ်သွားပါတယ်။

// router.get("/create");

// က

// GET /students/create

// ဖြစ်ပါတယ်။

// router.post("/");

// က

// POST /students

// ဖြစ်ပါတယ်။

// Router က Mini App

// ဒီလိုမြင်လို့ရပါတယ်။

// Express App
//       |
//       +------------------+
//       |                  |
//  Student Router      Teacher Router
//       |                  |
//    GET /              GET /
//    GET /create        GET /create
//    POST /             POST /

// Express App က Router တွေကို mount လုပ်ထားတာပါ။

// app.get() နဲ့ router.get() ဘာကွာလဲ?
// app.get()
// app.get("/students", ...);

// Main application ပေါ်မှာ route register လုပ်တာ။

// router.get()
// router.get("/", ...);

// Router object ပေါ်မှာ route register လုပ်တာ။

// ပြီးရင်

// app.use("/students", router);

// လုပ်တဲ့အချိန်

// "/students" + "/"

// ကိုပေါင်းပြီး

// /students

// ဖြစ်သွားပါတယ်။

// Request Flow

// User က

// GET /students/create

// ကို request လုပ်တယ်။

// ↓

// app.js

// app.use("/students", studentRoutes);

// Express က

// /students

// ကိုတွေ့တော့

// ↓

// studentRoutes.js

// router.get("/create", ...)

// ကိုရှာတယ်။

// ↓

// တွေ့ရင်

// studentController.create()

// ကို execute လုပ်ပါတယ်။

// Router Methods

// Router မှာ HTTP methods အားလုံးရှိပါတယ်။

// router.get()
// router.post()
// router.put()
// router.patch()
// router.delete()
// router.all()
// router.use()
// router.route()

// ဥပမာ

// router.put("/:id", updateStudent);

// router.delete("/:id", deleteStudent);

// router.patch("/:id", partialUpdate);
// Summary

// express.Router() က route တွေကို module အလိုက် ခွဲစီစဉ်နိုင်တဲ့ Router object တစ်ခုကို ဖန်တီးပေးပါတယ်။

// သင့် project မှာ

// const router = express.Router();

// router.get("/", studentController.index);
// router.get("/create", studentController.create);
// router.post("/", studentController.store);

// module.exports = router;

// ဆိုတာက Students ဆိုင်ရာ route တွေကို တစ်နေရာတည်းမှာစုထားတဲ့ mini routing module ဖြစ်ပြီး၊

// app.use("/students", studentRoutes);

// နဲ့ main Express application ထဲကို mount လုပ်လိုက်တဲ့အခါ

// GET /students → studentController.index
// GET /students/create → studentController.create
// POST /students → studentController.store

// ဆိုပြီး အလုပ်လုပ်သွားတာဖြစ်ပါတယ်။