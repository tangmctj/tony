const express = require('express');
const pool = require('../config/db');

const router = express.Router();

router.get('/site', async (req, res) => {
  try {
    const [sections] = await pool.query(
      'SELECT section_key, title, subtitle, content, image_url, sort_order FROM site_sections WHERE is_active = 1 ORDER BY sort_order ASC'
    );
    const [services] = await pool.query(
      'SELECT id, title, description, icon, sort_order FROM service_items WHERE is_active = 1 ORDER BY sort_order ASC'
    );

    const siteData = sections.reduce((acc, item) => {
      acc[item.section_key] = {
        title: item.title,
        subtitle: item.subtitle,
        content: item.content,
        image_url: item.image_url,
        sort_order: item.sort_order
      };
      return acc;
    }, {});

    return res.json({ sections: siteData, services });
  } catch (error) {
    return res.status(500).json({ message: '读取站点数据失败', error: error.message });
  }
});

router.get('/news', async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit || 10), 50);
    const [rows] = await pool.query(
      'SELECT id, title, summary, cover_image, published_at FROM news_items WHERE is_published = 1 ORDER BY published_at DESC LIMIT ?',
      [limit]
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: '读取新闻失败', error: error.message });
  }
});

router.post('/contact', async (req, res) => {
  const { name, company, email, phone, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ message: '姓名、电话和留言内容为必填项' });
  }

  try {
    await pool.query(
      'INSERT INTO contact_messages(name, company, email, phone, message) VALUES(?,?,?,?,?)',
      [name, company || null, email || null, phone, message]
    );
    return res.json({ message: '提交成功，我们会尽快联系您。' });
  } catch (error) {
    return res.status(500).json({ message: '提交失败', error: error.message });
  }
});

module.exports = router;
