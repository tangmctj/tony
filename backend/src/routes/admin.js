const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: '用户名和密码不能为空' });
  }

  try {
    const [admins] = await pool.query('SELECT id, username, password_hash, display_name FROM admins WHERE username = ? LIMIT 1', [username]);
    if (!admins.length) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }

    const admin = admins[0];
    const ok = admin.password_hash.startsWith('$2')
      ? await bcrypt.compare(password, admin.password_hash)
      : password === admin.password_hash;
    if (!ok) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username, display_name: admin.display_name },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    return res.json({ token, user: { id: admin.id, username: admin.username, display_name: admin.display_name } });
  } catch (error) {
    return res.status(500).json({ message: '登录失败', error: error.message });
  }
});

router.get('/news', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, summary, content, cover_image, is_published, published_at, created_at, updated_at FROM news_items ORDER BY created_at DESC'
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: '读取新闻失败', error: error.message });
  }
});

router.post('/news', authRequired, async (req, res) => {
  const { title, summary, content, cover_image, is_published = 1, published_at } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: '新闻标题和正文不能为空' });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO news_items(title, summary, content, cover_image, is_published, published_at)
       VALUES(?,?,?,?,?,?)`,
      [title, summary || null, content, cover_image || null, is_published ? 1 : 0, published_at || new Date()]
    );
    return res.json({ id: result.insertId, message: '新闻新增成功' });
  } catch (error) {
    return res.status(500).json({ message: '新闻新增失败', error: error.message });
  }
});

router.put('/news/:id', authRequired, async (req, res) => {
  const { id } = req.params;
  const { title, summary, content, cover_image, is_published, published_at } = req.body;

  try {
    const [result] = await pool.query(
      `UPDATE news_items
       SET title = ?, summary = ?, content = ?, cover_image = ?, is_published = ?, published_at = ?, updated_at = NOW()
       WHERE id = ?`,
      [title, summary || null, content, cover_image || null, is_published ? 1 : 0, published_at || new Date(), id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: '未找到对应新闻' });
    }

    return res.json({ message: '新闻更新成功' });
  } catch (error) {
    return res.status(500).json({ message: '新闻更新失败', error: error.message });
  }
});

router.delete('/news/:id', authRequired, async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM news_items WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ message: '未找到对应新闻' });
    }
    return res.json({ message: '新闻删除成功' });
  } catch (error) {
    return res.status(500).json({ message: '新闻删除失败', error: error.message });
  }
});

router.get('/sections', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, section_key, title, subtitle, content, image_url, is_active, sort_order FROM site_sections ORDER BY sort_order ASC'
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: '读取栏目失败', error: error.message });
  }
});

router.put('/sections/:id', authRequired, async (req, res) => {
  const { id } = req.params;
  const { title, subtitle, content, image_url, is_active, sort_order } = req.body;

  try {
    const [result] = await pool.query(
      `UPDATE site_sections
       SET title = ?, subtitle = ?, content = ?, image_url = ?, is_active = ?, sort_order = ?, updated_at = NOW()
       WHERE id = ?`,
      [title, subtitle || null, content || null, image_url || null, is_active ? 1 : 0, Number(sort_order || 0), id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: '未找到对应栏目' });
    }

    return res.json({ message: '栏目更新成功' });
  } catch (error) {
    return res.status(500).json({ message: '栏目更新失败', error: error.message });
  }
});

router.get('/contacts', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, company, email, phone, message, created_at FROM contact_messages ORDER BY created_at DESC'
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: '读取咨询留言失败', error: error.message });
  }
});

module.exports = router;
