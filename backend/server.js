import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import bodyParser from 'body-parser';
import pool from './db.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads'));

const upload = multer({ dest: 'uploads/' });

// 获取所有视频
app.get('/api/videos', async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM videos ORDER BY uploadDate DESC');
  res.json(rows);
});

// 新增视频（含文件上传）
app.post('/api/videos', upload.fields([
  { name: 'videoFile', maxCount: 1 },
  { name: 'thumbnailFile', maxCount: 1 }
]), async (req, res) => {
  const { title, description, category, duration } = req.body;
  const videoFile = req.files['videoFile']?.[0];
  const thumbnailFile = req.files['thumbnailFile']?.[0];

  if (!title || !description || !category || !duration || !videoFile || !thumbnailFile) {
    return res.status(400).json({ error: '缺少必填字段' });
  }

  const id = Date.now().toString();
  const videoUrl = `/uploads/${videoFile.filename}`;
  const thumbnail = `/uploads/${thumbnailFile.filename}`;
  const uploadDate = new Date().toISOString().split('T')[0];

  await pool.execute(
    'INSERT INTO videos (id, title, description, category, duration, videoUrl, thumbnail, uploadDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [id, title, description, category, duration, videoUrl, thumbnail, uploadDate]
  );

  res.json({ id, title, description, category, duration, videoUrl, thumbnail, uploadDate });
});

// 删除视频
app.delete('/api/videos/:id', async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM videos WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: '未找到视频' });

  // 删除文件
  try {
    fs.unlinkSync(path.join('uploads', path.basename(rows[0].videoUrl)));
    fs.unlinkSync(path.join('uploads', path.basename(rows[0].thumbnail)));
  } catch {}

  await pool.execute('DELETE FROM videos WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
}); 