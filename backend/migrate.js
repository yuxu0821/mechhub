import pool from './db.js';

const sqls = [
  `CREATE TABLE IF NOT EXISTS cases (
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
  )`,
  `CREATE TABLE IF NOT EXISTS messages (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    nickname   VARCHAR(100) NOT NULL,
    content    TEXT NOT NULL,
    is_visible TINYINT(1) DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS inquiries (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    contact     VARCHAR(100) NOT NULL,
    service     VARCHAR(100) DEFAULT NULL,
    description TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
];

for (const sql of sqls) {
  await pool.execute(sql);
  const tableName = sql.match(/TABLE IF NOT EXISTS (\w+)/)?.[1];
  console.log(`✓ 表 ${tableName} 已就绪`);
}

console.log('数据库迁移完成');
await pool.end();
