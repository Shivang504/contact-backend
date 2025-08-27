const express = require('express');
const router = express.Router();
const { getContact, getConatctByID, postContact, updateContact, deleteContact } = require('../controllers/contactContoller');

router.route('/').get(getContact);

router.route('/').post(postContact);

router.route('/:id').get(getConatctByID);

router.route('/:id').put(updateContact);

router.route('/:id').delete(deleteContact);

module.exports = router;
