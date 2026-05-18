const router = require('express').Router()
const Instructor = require("../models/instructor")


router.get("/new",(req,res)=>{
    res.render("new-instructor.ejs")
    
})

router.post("/",async (req,res)=>{
    const createdInstructor = await Instructor.create(req.body)
    res.redirect("/instructor")
})
router.get("/",async (req,res)=>{
    const allInstructor = await Instructor.find()
    res.render("all-instructor.ejs",{allInstructor: allInstructor})
})

router.get("/:id",async (req,res)=>{
    const foundInstructor = await Instructor.findById(req.params.id)
    res.render("one-instructor.ejs",{foundInstructor: foundInstructor})
})




module.exports = router