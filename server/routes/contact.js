import express from 'express';
import { body, validationResult } from 'express-validator';
import {
  submitContact,
  getContacts,
  getContact,
  markAsRead,
  deleteContact
} from '../controllers/contactController.js';

const router = express.Router();

// Validation middleware
const validateContact = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 10, max: 5000 })
    .withMessage('Message must be between 10 and 5000 characters')
];

// Middleware to handle validation errors
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// Routes
router.route('/')
  .get(getContacts)
  .post(validateContact, handleValidation, submitContact);

router.route('/:id')
  .get(getContact)
  .patch(markAsRead)
  .delete(deleteContact);

export default router;
