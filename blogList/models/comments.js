/* eslint-disable no-undef */
const mongoose = require('mongoose')


const CommentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  date: { type: Date, default: Date.now },
  blog: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Blog'
  },
  comments: Array,
})

CommentSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})


module.exports = mongoose.model('Comment', CommentSchema)