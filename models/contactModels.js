const mongoose = require('mongoose');

//schema

const contactSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add the contact name'],
    },
    email: {
      type: String,
      required: [true, 'Please add the contact email'],
    },
    phone: {
      type: String,
      required: [true, 'Please add the phone'],
    },
  },
  {
    timestamp: true,
  }
);

module.exports = mongoose.model('contact', contactSchema);
