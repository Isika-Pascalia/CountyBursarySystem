const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const { protect } = require("../middleware/auth");
const multer = require("multer");

const storage = multer.diskStorage({
  destination:(req,file,cb)=> cb(null,"uploads/"),
  filename:(req,file,cb)=> cb(null, Date.now()+"-"+file.originalname)
});
const upload = multer({ storage });

// Submit application
router.post("/", protect, upload.array("documents"), async (req,res)=>{
  const { name,school,course,requestedAmount } = req.body;
  const docs = req.files.map(f=>f.path);
  const app = await Application.create({ student:req.user._id,name,school,course,requestedAmount,documents:docs });
  res.json(app);
});

// Get applications
router.get("/", protect, async (req,res)=>{
  if(req.user.role==="admin") return res.json(await Application.find().populate("student","name email"));
  res.json(await Application.find({ student:req.user._id }));
});

// Approve/Reject (Admin)
router.put("/:id", protect, async (req,res)=>{
  if(req.user.role!=="admin") return res.status(401).json({ message:"Not authorized" });
  const app = await Application.findByIdAndUpdate(req.params.id,{ status:req.body.status },{ new:true });
  res.json(app);
});

module.exports = router;
