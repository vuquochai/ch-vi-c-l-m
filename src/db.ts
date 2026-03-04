import Database from 'better-sqlite3';
import path from 'path';
import { Job, Notification } from './types';

const db = new Database('jobs.db');

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    title TEXT,
    company TEXT,
    logo TEXT,
    location TEXT,
    salary TEXT,
    type TEXT,
    workMode TEXT,
    isBookmarked INTEGER DEFAULT 0,
    isRecent INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    avatar TEXT
  );

  CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    jobId TEXT,
    userId TEXT,
    status TEXT,
    appliedAt TEXT,
    FOREIGN KEY(jobId) REFERENCES jobs(id),
    FOREIGN KEY(userId) REFERENCES users(id)
  );
`);

// Seed data if empty
const jobCount = db.prepare('SELECT COUNT(*) as count FROM jobs').get() as { count: number };
if (jobCount.count === 0) {
  const insertJob = db.prepare(`
    INSERT INTO jobs (id, title, company, logo, location, salary, type, workMode, isBookmarked, isRecent)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Featured Jobs
  insertJob.run('1', 'Senior UI/UX Designer', 'FPT Software', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDeUfUnLTVwmYqT96tL0kHrFmatBfwwL30WtRQPq-cxuYWRKOxj81tx_kqf-f897dLzI61YpzTBmjEqZ47KFoiF86qQDiyoC4l2OjRi8tZNQY2eEzQuMoLv8HpSDfRWOx5NWdU8tQaijWwyGR8tlFXYmKiJ9UYQUwx0VYAG9vTYiebNik6cttgrev1ozGha_oDZ0LYTv-why-hlJw3F8cPXhLnDUan4Bc3g3lToTxHtDMrydrjKXJCEkYNu1vqaXhEgRRtQ1RGGGIA', 'Quận 9, TP. HCM', '25M - 45M VND', 'Toàn thời gian', 'Remote', 0, 0);
  insertJob.run('2', 'Digital Marketing Manager', 'VinGroup', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCllOiy5ZDlsjUNG9LtgoBZbaMmbeByGXyXyAYoWKcq3Xp9yoKiCHEyGMlmWAgYubSFAs2PtejKmCJ2A0trtxd1WKAfaORaS4giAmExWmRzZuJPmyzkNDrNG7r0JPCA_ifbrf4GVJGZ_iFcijAjwSU-N6jjQ1Bfd2I6gP1Yn-FMh36PlFSN7-CZ2ao1zGEP_PkZdUW2poIhj_qLU8rDXM5PkNghK-nBEhd44cXsZJxKwHhf26cZVb80lMQgVIAhM3IbDFOV0wFRhCb1', 'Ba Đình, Hà Nội', '20M - 35M VND', 'Toàn thời gian', 'On-site', 1, 0);
  insertJob.run('3', 'Backend Developer (Go)', 'Momo Tech', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYkgMK8jZqLl7ebzToUoPu8JI3LtV_oltBtzN9cmam44mOyNAPZSLYmWnf4LPFG93qlvJJ5KUdwBDxZIBUqd1tdu7sh7vvvOrZqcLr-18YO6dQpWCP302kUHXY5aYQFyftE0u8F2ZWChGI_2R0EL3f5YH98iOS9gPhaqu9SNnCHL7Gt7skIfbCw-A49Cj2w-zSPncZcZho-IdBUhuFywFsDuwBvVcvj42L6t1kfTJmMlplZz3cnBN3FQUoVAombyKX--Fl-AV5dUuh', 'Quận 7, TP. HCM', '30M - 50M VND', 'Hợp đồng', 'Hybrid', 0, 0);

  // Recent Jobs
  insertJob.run('4', 'Product Designer', 'Shopee', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDeUfUnLTVwmYqT96tL0kHrFmatBfwwL30WtRQPq-cxuYWRKOxj81tx_kqf-f897dLzI61YpzTBmjEqZ47KFoiF86qQDiyoC4l2OjRi8tZNQY2eEzQuMoLv8HpSDfRWOx5NWdU8tQaijWwyGR8tlFXYmKiJ9UYQUwx0VYAG9vTYiebNik6cttgrev1ozGha_oDZ0LYTv-why-hlJw3F8cPXhLnDUan4Bc3g3lToTxHtDMrydrjKXJCEkYNu1vqaXhEgRRtQ1RGGGIA', 'Quận 1, TP. HCM', '18M - 30M VND', 'Toàn thời gian', 'On-site', 0, 1);
  insertJob.run('5', 'Frontend Engineer (React)', 'VNG Corporation', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYkgMK8jZqLl7ebzToUoPu8JI3LtV_oltBtzN9cmam44mOyNAPZSLYmWnf4LPFG93qlvJJ5KUdwBDxZIBUqd1tdu7sh7vvvOrZqcLr-18YO6dQpWCP302kUHXY5aYQFyftE0u8F2ZWChGI_2R0EL3f5YH98iOS9gPhaqu9SNnCHL7Gt7skIfbCw-A49Cj2w-zSPncZcZho-IdBUhuFywFsDuwBvVcvj42L6t1kfTJmMlplZz3cnBN3FQUoVAombyKX--Fl-AV5dUuh', 'Quận 7, TP. HCM', '22M - 40M VND', 'Toàn thời gian', 'Hybrid', 0, 1);
}

const notifCount = db.prepare('SELECT COUNT(*) as count FROM notifications').get() as { count: number };
if (notifCount.count === 0) {
  const insertNotif = db.prepare(`
    INSERT INTO notifications (id, title, content, time, type, isRead, dateGroup)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  insertNotif.run('1', 'Hồ sơ của bạn đã được duyệt', 'Công ty Công nghệ ABC đã chấp nhận đơn ứng tuyển vị trí UI Designer của bạn.', '2 ph', 'success', 0, 'Hôm nay');
  insertNotif.run('2', 'Gợi ý việc làm phù hợp', 'Có 5 công việc Product Designer mới phù hợp với kỹ năng của bạn tại TP.HCM.', '1 giờ', 'work', 1, 'Hôm nay');
  insertNotif.run('3', 'Lịch phỏng vấn mới', 'Bạn có lịch phỏng vấn trực tuyến với VinGroup vào 10:00 sáng mai.', '3 giờ', 'alert', 0, 'Hôm nay');
  insertNotif.run('4', 'Nhà tuyển dụng đã xem hồ sơ', 'Shopee vừa xem hồ sơ của bạn cho vị trí Senior UX Designer.', '1 ngày', 'view', 1, 'Hôm qua');
  insertNotif.run('5', 'Bản tin thị trường lao động', 'Xu hướng tuyển dụng ngành IT trong quý 3 năm 2024 có gì mới?', '1 ngày', 'news', 1, 'Hôm qua');
}

export const getJobs = (search?: string, type?: string, workMode?: string) => {
  let query = 'SELECT * FROM jobs WHERE 1=1';
  const params: any[] = [];

  if (search) {
    query += ' AND (title LIKE ? OR company LIKE ? OR location LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }
  if (workMode) {
    query += ' AND workMode = ?';
    params.push(workMode);
  }

  const jobs = db.prepare(query).all(...params) as any[];
  return jobs.map(job => ({
    ...job,
    isBookmarked: !!job.isBookmarked,
    isRecent: !!job.isRecent
  }));
};

export const registerUser = (user: any) => {
  const id = Math.random().toString(36).substr(2, 9);
  db.prepare('INSERT INTO users (id, name, email, password, avatar) VALUES (?, ?, ?, ?, ?)')
    .run(id, user.name, user.email, user.password, user.avatar || '');
  return { id, ...user };
};

export const loginUser = (email: string, pass: string) => {
  return db.prepare('SELECT * FROM users WHERE email = ? AND password = ?').get(email, pass) as any;
};

export const applyForJob = (jobId: string, userId: string) => {
  const id = Math.random().toString(36).substr(2, 9);
  const appliedAt = new Date().toISOString();
  db.prepare('INSERT INTO applications (id, jobId, userId, status, appliedAt) VALUES (?, ?, ?, ?, ?)')
    .run(id, jobId, userId, 'Pending', appliedAt);
  return { id, jobId, userId, status: 'Pending', appliedAt };
};

export const getUserApplications = (userId: string) => {
  return db.prepare(`
    SELECT a.*, j.title, j.company, j.logo 
    FROM applications a 
    JOIN jobs j ON a.jobId = j.id 
    WHERE a.userId = ?
  `).all(userId) as any[];
};

export const getNotifications = () => {
  const notifications = db.prepare('SELECT * FROM notifications').all() as any[];
  return notifications.map(n => ({
    ...n,
    isRead: !!n.isRead
  }));
};

export const toggleBookmark = (id: string) => {
  db.prepare('UPDATE jobs SET isBookmarked = 1 - isBookmarked WHERE id = ?').run(id);
};

export const markAsRead = (id: string) => {
  db.prepare('UPDATE notifications SET isRead = 1 WHERE id = ?').run(id);
};
