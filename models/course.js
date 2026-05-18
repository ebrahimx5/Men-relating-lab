const mongoose = require('mongoose')
const { type } = require('node:os')
const instructor = require('./instructor')
const reviewsSchema = new mongoose.Schema({
    studentName: {
        type: String,
    required: true},
    rating: {
        type: Number,
        min: 1,
        max: 5
    }
,
    comment: String
})
const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    price: Number,
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Instructor"
    },
    reviews: [reviewsSchema]
})

const Course = mongoose.model('Course',courseSchema)
const Review = mongoose.model('Review',reviewsSchema)

module.exports = {Course, Review}