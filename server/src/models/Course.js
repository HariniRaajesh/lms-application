const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
     category: {type: String,enum: ["Technology", "Marketing", "Communication"], // allowed values
    required: true
  }
  },
  { timestamps: true }
);

module.exports = { Course: mongoose.model('Course', courseSchema) };


