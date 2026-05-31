import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import bodyParser from 'body-parser';
import pool from './db.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads'));

// ==================== 文件上传配置 ====================

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'videoFile') {
      const allowed = /mp4|webm|ogg|mov|avi/;
      if (allowed.test(path.extname(file.originalname).toLowerCase()) && allowed.test(file.mimetype)) {
        return cb(null, true);
      }
      return cb(new Error('只允许上传视频文件 (mp4, webm, ogg, mov, avi)'));
    }
    if (file.fieldname === 'thumbnailFile') {
      const allowed = /jpeg|jpg|png|gif|webp/;
      if (allowed.test(path.extname(file.originalname).toLowerCase()) && allowed.test(file.mimetype)) {
        return cb(null, true);
      }
      return cb(new Error('只允许上传图片文件 (jpeg, jpg, png, gif, webp)'));
    }
    if (file.fieldname === 'caseFile') {
      // 案例下载文件：支持常见工程文件格式
      const allowed = /zip|rar|7z|step|stp|sldprt|sldasm|slddrw|igs|iges|stl|pdf|dwg|dxf/;
      if (allowed.test(path.extname(file.originalname).toLowerCase())) {
        return cb(null, true);
      }
      return cb(new Error('不支持该文件格式'));
    }
    cb(null, true);
  }
});

// ==================== 统计概览 ====================

app.get('/api/stats', async (req, res) => {
  try {
    const [[{ videoCount }]] = await pool.execute('SELECT COUNT(*) as videoCount FROM videos');
    const [[{ caseCount }]] = await pool.execute('SELECT COUNT(*) as caseCount FROM cases');
    const [[{ messageCount }]] = await pool.execute('SELECT COUNT(*) as messageCount FROM messages');
    const [[{ inquiryCount }]] = await pool.execute('SELECT COUNT(*) as inquiryCount FROM inquiries');
    res.json({ videoCount, caseCount, messageCount, inquiryCount });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: error.message });
  }
});

// ==================== 视频接口 ====================

app.get('/api/videos', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM videos ORDER BY uploadDate DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取视频列表失败' });
  }
});

app.get('/api/videos/category/:category', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM videos WHERE category = ? ORDER BY uploadDate DESC',
      [req.params.category]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取视频列表失败' });
  }
});

app.get('/api/videos/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM videos WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到视频' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取视频失败' });
  }
});

app.post('/api/videos', upload.fields([
  { name: 'videoFile', maxCount: 1 },
  { name: 'thumbnailFile', maxCount: 1 }
]), async (req, res) => {
  try {
    const { title, description, category, duration } = req.body;
    const videoFile = req.files['videoFile']?.[0];
    const thumbnailFile = req.files['thumbnailFile']?.[0];

    if (!title || !description || !category || !duration || !videoFile || !thumbnailFile) {
      return res.status(400).json({ error: '缺少必填字段' });
    }

    const validCategories = ['运动仿真', '设计画图', '有限元仿真'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ error: '无效的分类' });
    }

    const id = Date.now().toString();
    const videoUrl = `/uploads/${videoFile.filename}`;
    const thumbnail = `/uploads/${thumbnailFile.filename}`;
    const uploadDate = new Date().toISOString().split('T')[0];

    await pool.execute(
      'INSERT INTO videos (id, title, description, category, duration, videoUrl, thumbnail, uploadDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, title, description, category, duration, videoUrl, thumbnail, uploadDate]
    );

    res.status(201).json({ id, title, description, category, duration, videoUrl, thumbnail, uploadDate });
  } catch (error) {
    if (req.files) {
      ['videoFile', 'thumbnailFile'].forEach(field => {
        try { if (req.files[field]) fs.unlinkSync(req.files[field][0].path); } catch {}
      });
    }
    res.status(500).json({ error: '服务器错误', message: '上传视频失败' });
  }
});

// 修复：视频编辑接口
app.put('/api/videos/:id', async (req, res) => {
  try {
    const { title, description, category, duration } = req.body;
    const [rows] = await pool.execute('SELECT * FROM videos WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到视频' });

    await pool.execute(
      'UPDATE videos SET title = ?, description = ?, category = ?, duration = ? WHERE id = ?',
      [title, description, category, duration, req.params.id]
    );

    const [updated] = await pool.execute('SELECT * FROM videos WHERE id = ?', [req.params.id]);
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '更新视频失败' });
  }
});

app.delete('/api/videos/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM videos WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到视频' });

    const video = rows[0];
    try {
      const videoPath = path.join('uploads', path.basename(video.videoUrl));
      const thumbnailPath = path.join('uploads', path.basename(video.thumbnail));
      if (fs.existsSync(videoPath)) fs.unlinkSync(videoPath);
      if (fs.existsSync(thumbnailPath)) fs.unlinkSync(thumbnailPath);
    } catch {}

    await pool.execute('DELETE FROM videos WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: '视频删除成功' });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '删除视频失败' });
  }
});

// ==================== 案例接口 ====================

// 获取所有案例（JOIN videos 拿缩略图）
app.get('/api/cases', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT c.*, v.thumbnail as cover, v.title as videoTitle
      FROM cases c
      LEFT JOIN videos v ON c.video_id = v.id
      ORDER BY c.created_at DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取案例列表失败' });
  }
});

// 按分类获取案例
app.get('/api/cases/category/:category', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT c.*, v.thumbnail as cover, v.title as videoTitle
      FROM cases c
      LEFT JOIN videos v ON c.video_id = v.id
      WHERE c.category = ?
      ORDER BY c.created_at DESC
    `, [req.params.category]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取案例失败' });
  }
});

// 获取单个案例
app.get('/api/cases/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT c.*, v.thumbnail as cover, v.title as videoTitle
      FROM cases c
      LEFT JOIN videos v ON c.video_id = v.id
      WHERE c.id = ?
    `, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到案例' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取案例失败' });
  }
});

// 新建案例（可选上传下载文件）
app.post('/api/cases', upload.fields([{ name: 'caseFile', maxCount: 1 }]), async (req, res) => {
  try {
    const { title, description, category, video_id, access_type, download_url, tags } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: '缺少必填字段', message: '标题和分类为必填项' });
    }

    const validCategories = ['机械设计', '运动仿真', '加工图纸', '有限元分析'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ error: '无效的分类' });
    }

    const id = Date.now().toString();
    // 如果上传了文件，优先用上传路径；否则用传入的 URL
    const caseFile = req.files?.['caseFile']?.[0];
    const finalDownloadUrl = caseFile ? `/uploads/${caseFile.filename}` : (download_url || null);

    await pool.execute(
      'INSERT INTO cases (id, title, description, category, video_id, access_type, download_url, tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, title, description || null, category, video_id || null, access_type || 'contact', finalDownloadUrl, tags || null]
    );

    const [rows] = await pool.execute(`
      SELECT c.*, v.thumbnail as cover, v.title as videoTitle
      FROM cases c LEFT JOIN videos v ON c.video_id = v.id
      WHERE c.id = ?
    `, [id]);

    res.status(201).json(rows[0]);
  } catch (error) {
    if (req.files?.['caseFile']) {
      try { fs.unlinkSync(req.files['caseFile'][0].path); } catch {}
    }
    res.status(500).json({ error: '服务器错误', message: '创建案例失败' });
  }
});

// 编辑案例
app.put('/api/cases/:id', upload.fields([{ name: 'caseFile', maxCount: 1 }]), async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM cases WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到案例' });

    const { title, description, category, video_id, access_type, download_url, tags } = req.body;
    const caseFile = req.files?.['caseFile']?.[0];
    const finalDownloadUrl = caseFile ? `/uploads/${caseFile.filename}` : (download_url ?? rows[0].download_url);

    await pool.execute(
      'UPDATE cases SET title=?, description=?, category=?, video_id=?, access_type=?, download_url=?, tags=? WHERE id=?',
      [
        title ?? rows[0].title,
        description ?? rows[0].description,
        category ?? rows[0].category,
        video_id !== undefined ? (video_id || null) : rows[0].video_id,
        access_type ?? rows[0].access_type,
        finalDownloadUrl,
        tags ?? rows[0].tags,
        req.params.id
      ]
    );

    const [updated] = await pool.execute(`
      SELECT c.*, v.thumbnail as cover, v.title as videoTitle
      FROM cases c LEFT JOIN videos v ON c.video_id = v.id
      WHERE c.id = ?
    `, [req.params.id]);

    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '更新案例失败' });
  }
});

// 删除案例
app.delete('/api/cases/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM cases WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到案例' });

    const caseItem = rows[0];
    if (caseItem.download_url?.startsWith('/uploads/')) {
      try {
        const filePath = path.join('uploads', path.basename(caseItem.download_url));
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      } catch {}
    }

    await pool.execute('DELETE FROM cases WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: '案例删除成功' });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '删除案例失败' });
  }
});

// ==================== 留言接口 ====================

// 前台：获取可见留言
app.get('/api/messages', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, nickname, content, created_at FROM messages WHERE is_visible = 1 ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取留言失败' });
  }
});

// 后台：获取所有留言（含隐藏）
app.get('/api/messages/all', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取留言失败' });
  }
});

// 提交留言
app.post('/api/messages', async (req, res) => {
  try {
    const { nickname, content } = req.body;
    if (!nickname || !content) {
      return res.status(400).json({ error: '昵称和内容不能为空' });
    }
    if (content.length > 500) {
      return res.status(400).json({ error: '留言内容不能超过500字' });
    }

    const [result] = await pool.execute(
      'INSERT INTO messages (nickname, content) VALUES (?, ?)',
      [nickname.trim(), content.trim()]
    );

    res.status(201).json({ id: result.insertId, nickname, content, created_at: new Date() });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '提交留言失败' });
  }
});

// 切换留言可见性
app.put('/api/messages/:id/visibility', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM messages WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到留言' });

    const newVisible = rows[0].is_visible ? 0 : 1;
    await pool.execute('UPDATE messages SET is_visible = ? WHERE id = ?', [newVisible, req.params.id]);
    res.json({ success: true, is_visible: newVisible });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '操作失败' });
  }
});

// 删除留言
app.delete('/api/messages/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id FROM messages WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: '未找到留言' });

    await pool.execute('DELETE FROM messages WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: '留言删除成功' });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '删除留言失败' });
  }
});

// ==================== 定制需求接口 ====================

// 提交需求
app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, contact, service, description } = req.body;
    if (!name || !contact) {
      return res.status(400).json({ error: '姓名和联系方式不能为空' });
    }

    const [result] = await pool.execute(
      'INSERT INTO inquiries (name, contact, service, description) VALUES (?, ?, ?, ?)',
      [name.trim(), contact.trim(), service || null, description || null]
    );

    res.status(201).json({ id: result.insertId, message: '需求提交成功，我们会尽快联系您' });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '提交需求失败' });
  }
});

// 后台：查看所有需求
app.get('/api/inquiries', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM inquiries ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '获取需求列表失败' });
  }
});

// 删除需求
app.delete('/api/inquiries/:id', async (req, res) => {
  try {
    await pool.execute('DELETE FROM inquiries WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '服务器错误', message: '删除失败' });
  }
});

// ==================== 健康检查 ====================

app.get('/api/health', async (req, res) => {
  try {
    await pool.execute('SELECT 1');
    res.json({ status: 'ok', timestamp: new Date().toISOString(), database: 'connected', uptime: process.uptime() });
  } catch (error) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: error.message });
  }
});

// ==================== 错误处理 ====================

app.use((req, res) => {
  res.status(404).json({ error: '未找到接口', message: `接口 ${req.path} 不存在` });
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: '文件过大', message: '文件大小不能超过500MB' });
    }
    return res.status(400).json({ error: '文件上传错误', message: err.message });
  }
  res.status(500).json({ error: '服务器错误', message: err.message || '发生未知错误' });
});

// ==================== 启动服务器 ====================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('  专研机械 - 后端服务已启动');
  console.log('='.repeat(50));
  console.log(`  服务地址: http://localhost:${PORT}`);
  console.log(`  启动时间: ${new Date().toISOString()}`);
  console.log('='.repeat(50));
  console.log('  视频接口: GET/POST /api/videos  PUT/DELETE /api/videos/:id');
  console.log('  案例接口: GET/POST /api/cases   PUT/DELETE /api/cases/:id');
  console.log('  留言接口: GET/POST /api/messages DELETE /api/messages/:id');
  console.log('  需求接口: GET/POST /api/inquiries');
  console.log('  统计接口: GET /api/stats');
  console.log('='.repeat(50));
});

process.on('SIGTERM', () => { console.log('收到SIGTERM，正在关闭...'); process.exit(0); });
process.on('SIGINT', () => { console.log('收到SIGINT，正在关闭...'); process.exit(0); });
