const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const router = express.Router();

// Get attendance for a course
router.get('/course/:courseId', authenticateToken, async (req, res) => {
  try {
    const { courseId } = req.params;
    const [attendance] = await pool.query(`
      SELECT a.*, CONCAT(u.first_name, ' ', u.last_name) as student_name, s.student_id
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      JOIN users u ON s.user_id = u.id
      WHERE a.course_id = ?
      ORDER BY a.date DESC, u.first_name
    `, [courseId]);
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch attendance', error: error.message });
  }
});

// Mark attendance
router.post('/', authenticateToken, authorizeRole(['admin', 'faculty']), async (req, res) => {
  try {
    const { studentId, courseId, date, status } = req.body;
    
    const [result] = await pool.query(
      'INSERT INTO attendance (student_id, course_id, date, status) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE status = ?',
      [studentId, courseId, date, status, status]
    );

    res.status(201).json({ message: 'Attendance marked successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to mark attendance', error: error.message });
  }
});

// Get student attendance summary
router.get('/student/:studentId', authenticateToken, async (req, res) => {
  try {
    const { studentId } = req.params;
    const [summary] = await pool.query(`
      SELECT 
        c.course_name,
        c.course_code,
        COUNT(*) as total_classes,
        SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as present_classes,
        ROUND((SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) / COUNT(*)) * 100, 2) as attendance_percentage
      FROM attendance a
      JOIN courses c ON a.course_id = c.id
      WHERE a.student_id = ?
      GROUP BY c.id, c.course_name, c.course_code
    `, [studentId]);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch attendance summary', error: error.message });
  }
});

module.exports = router;