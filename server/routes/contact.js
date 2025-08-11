const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

router.get('/', async (req, res) => {
  const messages = await Contact.find().sort({ date: -1 });
  res.json(messages);
});

router.post('/', async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json(contact);
});

router.delete('/:id', async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: 'Message deleted' });
});

module.exports = router;