const { Form } = require("../models");

// GET all forms
exports.getForms = async (req, res) => {
  try {
    const forms = await Form.findAll();
    res.json(forms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE new form
exports.createForm = async (req, res) => {
  try {
    const form = await Form.create(req.body);
    res.status(201).json(form);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
