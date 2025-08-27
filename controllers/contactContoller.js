const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModels');

// @desc get all contacts
//@ GET /api/contact
//@access public

const getContact = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();
  res.status(200).json(contacts);
});

// @desc create contacts
//@ POST /api/contact
//@access public
const postContact = asyncHandler(async (req, res) => {
  console.log(req.body);
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error('All fields are mandatory');
  }
  const contact = await Contact.create({
    name,
    email,
    phone,
  });
  res.status(201).json(contact);
});

// @desc get constct by id
//@ GET /api/contact
//@access public
const getConatctByID = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('contact not found');
  }
  res.status(200).json(contact);
});

// @desc get update conatct
//@ PUT /api/contact
//@access public
const updateContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('contact not found');
  }
  const updatedContact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updatedContact);
});

// @desc get Delete conatct
//@ DELETE /api/contact
//@access public
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('contact not found');
  }
  await Contact.findByIdAndDelete(req.params.id); // ✅ delete specific contact
  res.status(200).json({ message: 'Contact deleted successfully', contact });
});

module.exports = { getContact, postContact, getConatctByID, updateContact, deleteContact };
