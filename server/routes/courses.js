const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const router = express.Router();

// Get all courses
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [courses] = await pool.query(`
      SELECT c.*, CONCAT(u.first_name, ' ', u.last_name) as faculty_name
      FROM courses c
      LEFT JOIN faculty f ON c.faculty_id = f.id
      LEFT JOIN users u ON f.user_id = u.id
      ORDER BY c.course_code
    `);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch courses', error: error.message });
  }
});

// Create course
router.post('/', authenticateToken, authorizeRole(['admin', 'faculty']), async (req, res) => {
  try {
    const { courseCode, courseName, credits, department, semester, description, facultyId } = req.body;
    
    const [result] = await pool.query(
      'INSERT INTO courses (course_code, course_name, credits, department, semester, description, faculty_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [courseCode, courseName, credits, department, semester, description, facultyId]
    );

    res.status(201).json({ message: 'Course created successfully', courseId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create course', error: error.message });
  }
});

// Update course
router.put('/:id', authenticateToken, authorizeRole(['admin', 'faculty']), async (req, res) => {
  try {
    const { id } = req.params;
    const { courseCode, courseName, credits, department, semester, description, facultyId } = req.body;
    
    await pool.query(
      'UPDATE courses SET course_code = ?, course_name = ?, credits = ?, department = ?, semester = ?, description = ?, faculty_id = ? WHERE id = ?',
      [courseCode, courseName, credits, department, semester, description, facultyId, id]
    );

    res.json({ message: 'Course updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update course', error: error.message });
  }
});

// Delete course
router.delete('/:id', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM courses WHERE id = ?', [id]);
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete course', error: error.message });
  }
});

module.exports = router;