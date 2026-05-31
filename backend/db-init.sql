-- 专研机械 数据库新增表脚本
-- 在已有 videos 表的基础上，新增 cases / messages / inquiries 三张表

-- 成品案例表
CREATE TABLE IF NOT EXISTS cases (
  id           VARCHAR(64) PRIMARY KEY,
  title        VARCHAR(255) NOT NULL,
  description  TEXT,
  category     ENUM('机械设计','运动仿真','加工图纸','有限元分析') NOT NULL,
  video_id     VARCHAR(64) DEFAULT NULL,
  access_type  ENUM('free','contact') DEFAULT 'contact',
  download_url VARCHAR(512) DEFAULT NULL,
  tags         VARCHAR(255) DEFAULT NULL,
  created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (video_id) REFERENCES videos(id) ON DELETE SET NULL
);

-- 留言板表
CREATE TABLE IF NOT EXISTS messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  nickname   VARCHAR(100) NOT NULL,
  content    TEXT NOT NULL,
  is_visible TINYINT(1) DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 定制服务需求表
CREATE TABLE IF NOT EXISTS inquiries (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  contact     VARCHAR(100) NOT NULL,
  service     VARCHAR(100) DEFAULT NULL,
  description TEXT,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);
