const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const router = express.Router();

// Get all students
router.get('/', authenticateToken, authorizeRole(['admin', 'faculty']), async (req, res) => {
  try {
    const [students] = await pool.query(`
      SELECT s.*, u.first_name, u.last_name, u.email, u.phone, u.address
      FROM students s
      JOIN users u ON s.user_id = u.id
      ORDER BY s.student_id
    `);
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch students', error: error.message });
  }
});

// Create student
router.post('/', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const { userId, studentId, department, semester, admissionYear } = req.body;
    
    const [result] = await pool.query(
      'INSERT INTO students (user_id, student_id, department, semester, admission_year) VALUES (?, ?, ?, ?, ?)',
      [userId, studentId, department, semester, admissionYear]
    );

    res.status(201).json({ message: 'Student created successfully', studentId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create student', error: error.message });
  }
});

// Update student
router.put('/:id', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { department, semester, status } = req.body;
    
    await pool.query(
      'UPDATE students SET department = ?, semester = ?, status = ? WHERE id = ?',
      [department, semester, status, id]
    );

    res.json({ message: 'Student updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update student', error: error.message });
  }
});

// Delete student
router.delete('/:id', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM students WHERE id = ?', [id]);
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete student', error: error.message });
  }
});

module.exports = router;