const router = require('express').Router()
const Course = require("../models/course")
const Instructor = require("../models/instructor")


router.get("/new",async (req,res)=>{
    const allInstructor = await Instructor.find()
    res.render("new-course.ejs",{allInstructor: allInstructor})
    
})

router.get("/",async (req,res)=>{
    const allCourses = await Course.find()
    res.render("all-course.ejs",{allCourses: allCourses})
})
router.get("/:id",async (req,res) => {
    const foundCourse = await Course.findById(req.params.id).populate('instructor')
    res.render("one-course.ejs",{foundCourse: foundCourse})
})
router.get("/delete/:id",async(req,res)=>{
    const deletedCourse = await Course.findByIdAndDelete(req.params.id)
    res.redirect("all-course.ejs")
})

router.get("/update",(req,res)=>{
    
})

router.post("/",async(req,res)=>{
    createdCourse = await Course.create(req.body)
    res.redirect("/courses")
})





module.exports = router