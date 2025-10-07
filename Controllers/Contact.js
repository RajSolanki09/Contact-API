const Contact = require("../models/Contact");

//get all contacts

const getContacts = async (req, res) => {
    const contacts = await Contact.find();
    if(!contacts || contacts.length === 0){
        return res.status(404).json({message: "No contacts found"});
    }
    res.status(200).json({contacts});
}

//get by id
const getContactById = async (req, res) => {
    const {id} = req.params;
    const contact = await Contact.findById(id);
    if(!contact){
        return res.status(404).json({message: "Contact not found"});
    }
    res.status(200).json({contact});
}

// add new contact
const newContact = async (req, res) => {
    const {name,email,phone,type}= req.body;
    if(!name || !email || !phone || !type){
        return res.status(400).json({message: "All fields are required"});
    }
    const content = await Contact.create({name,email,phone,type,user: req.user});
    res.status(201).json({message: "Contact created successfully",content});

}

// update contact by id
const updateContact = async (req, res) => {
    const {id} = req.params;
    const {name,email,phone,type}= req.body;
    const updatedContact = await Contact.findByIdAndUpdate(id, {name,email,phone,type}, {new: true});
    if(!updatedContact){
        return res.status(404).json({message: "Contact not found"});
    }
    res.status(200).json({message: "Contact updated successfully",updatedContact});
}

// delete contact by id
const deleteContact = async (req, res) => {
    const {id} = req.params;
    const deletedContact = await Contact.findByIdAndDelete(id);
    if(!deletedContact){
        return res.status(404).json({message: "Contact not found"});
    }
    res.status(200).json({message: "Contact deleted successfully",deletedContact});
}

// get contact by user id
const getContactByUserId = async (req, res) => {
    const userId = req.params.userId;
    const contacts = await Contact.find({ user: userId });
    if (!contacts || contacts.length === 0) {
        return res.status(404).json({ message: "No contacts found for this user" });
    }
    res.status(200).json({ contacts });


}
module.exports = { newContact ,getContacts,getContactById,updateContact,deleteContact,getContactByUserId};