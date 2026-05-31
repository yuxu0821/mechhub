# 专研机械 - 后端API文档

## 简介

这是专研机械网站的后端服务，提供视频管理的RESTful API接口。

## 技术栈

- **Node.js** + **Express** - Web框架
- **MySQL** - 数据库
- **Multer** - 文件上传处理
- **CORS** - 跨域支持

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置数据库

编辑 `db.js` 文件，配置你的MySQL数据库连接信息：

```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'mechhub',
  waitForConnections: true,
  connectionLimit: 10
});
```

### 3. 创建数据库表

```sql
CREATE DATABASE IF NOT EXISTS mechhub;

USE mechhub;

CREATE TABLE videos (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  duration VARCHAR(50),
  videoUrl VARCHAR(500) NOT NULL,
  thumbnail VARCHAR(500),
  uploadDate DATE,
  INDEX idx_category (category),
  INDEX idx_uploadDate (uploadDate)
);
```

### 4. 启动服务

```bash
npm start
```

服务将在 http://localhost:4000 启动

## API接口文档

### 1. 获取所有视频

**请求**
```
GET /api/videos
```

**响应**
```json
[
  {
    "id": "1234567890",
    "title": "SolidWorks建模教程",
    "description": "详细的建模步骤讲解",
    "category": "设计画图",
    "duration": "10:30",
    "videoUrl": "/uploads/video.mp4",
    "thumbnail": "/uploads/thumb.jpg",
    "uploadDate": "2024-01-01"
  }
]
```

### 2. 获取单个视频

**请求**
```
GET /api/videos/:id
```

**响应**
```json
{
  "id": "1234567890",
  "title": "SolidWorks建模教程",
  "description": "详细的建模步骤讲解",
  "category": "设计画图",
  "duration": "10:30",
  "videoUrl": "/uploads/video.mp4",
  "thumbnail": "/uploads/thumb.jpg",
  "uploadDate": "2024-01-01"
}
```

### 3. 按分类获取视频

**请求**
```
GET /api/videos/category/:category
```

**参数**
- `category`: 分类名称（运动仿真 | 设计画图 | 有限元仿真）

**响应**
```json
[
  {
    "id": "1234567890",
    "title": "SolidWorks建模教程",
    "category": "设计画图",
    ...
  }
]
```

### 4. 上传新视频

**请求**
```
POST /api/videos
Content-Type: multipart/form-data
```

**参数**
- `title` (string, 必填): 视频标题
- `description` (string, 必填): 视频描述
- `category` (string, 必填): 分类（运动仿真 | 设计画图 | 有限元仿真）
- `duration` (string, 必填): 视频时长
- `videoFile` (file, 必填): 视频文件（支持 mp4, webm, ogg, mov, avi）
- `thumbnailFile` (file, 必填): 缩略图文件（支持 jpeg, jpg, png, gif, webp）

**限制**
- 文件大小：最大 500MB
- 视频格式：mp4, webm, ogg, mov, avi
- 图片格式：jpeg, jpg, png, gif, webp

**响应**
```json
{
  "id": "1234567890",
  "title": "SolidWorks建模教程",
  "description": "详细的建模步骤讲解",
  "category": "设计画图",
  "duration": "10:30",
  "videoUrl": "/uploads/video.mp4",
  "thumbnail": "/uploads/thumb.jpg",
  "uploadDate": "2024-01-01"
}
```

### 5. 删除视频

**请求**
```
DELETE /api/videos/:id
```

**响应**
```json
{
  "success": true,
  "message": "视频删除成功"
}
```

### 6. 健康检查

**请求**
```
GET /api/health
```

**响应**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "database": "connected",
  "uptime": 12345.67
}
```

## 错误处理

所有错误响应都遵循以下格式：

```json
{
  "error": "错误类型",
  "message": "详细错误信息"
}
```

**常见错误码**
- `400` - 请求参数错误
- `404` - 资源不存在
- `500` - 服务器内部错误

## 日志系统

服务器会记录所有API请求和错误信息，格式如下：

```
[2024-01-01T12:00:00.000Z] GET /api/videos - 查询所有视频
[2024-01-01T12:00:00.100Z] 成功返回 10 个视频
```

## 文件存储

- 上传的视频和缩略图存储在 `uploads/` 目录
- 文件命名格式：`时间戳-随机数.扩展名`
- 删除视频时会同时删除相关文件

## 开发建议

1. **环境变量**: 建议使用 `.env` 文件管理敏感配置
2. **数据库索引**: 已为 `category` 和 `uploadDate` 字段添加索引
3. **文件大小**: 根据实际需求调整文件上传大小限制
4. **备份**: 定期备份数据库和 `uploads/` 目录

## 许可证

本项目为个人学习项目，仅供学习交流使用。
