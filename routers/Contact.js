const express = require('express');
const { getContacts, newContact, getContactById, updateContact, deleteContact, getContactByUserId } = require('../Controllers/Contact');
const isAuthenticated = require('../middleware/Auth');
const ContactRouter = express.Router();

// add new contact
// @api dsc : creating contact
// @api route : POST /api/new
// @api access : private
// method : POST
ContactRouter.post('/new', isAuthenticated, newContact);
// get all contacts
// @api dsc : get all contacts
// @api route : GET /api/contacts
// @api access : private
// method : GET
ContactRouter.get('/', getContacts);

// get, update, delete contact by id
ContactRouter.get('/:id', getContactById);
ContactRouter.put('/:id', isAuthenticated, updateContact);
ContactRouter.delete('/:id', isAuthenticated, deleteContact);
ContactRouter.get('/user/:userId', getContactByUserId)

module.exports = ContactRouter;