const router = require('express').Router()
const {Course, Review} = require('../models/course')

router.get("/courses/:id/reviews", async(req,res)=>{
    const foundCourse = await Course.findById(req.params.id)
    res.render("new-review.ejs",{Courseid: req.params.id})

})

router.post("/courses/:id/reviews",async (req,res)=>{
    const foundCourse = await Course.findById(req.params.id)
    const addedReview = await Review.create(req.body)
    res.redirect("/courses/<%= foundCourse._id %>")
})

module.exports = router