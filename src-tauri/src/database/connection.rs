/**
 * 数据库连接管理
 */
use std::sync::Mutex;
use rusqlite::Connection;
use crate::utils::AppResult;

/// 线程安全的数据库连接包装
pub struct Database {
    connection: Mutex<Connection>,
}

impl Database {
    /// 创建新的数据库连接
    pub fn new(connection: Connection) -> Self {
        Self {
            connection: Mutex::new(connection),
        }
    }

    /// 获取数据库连接
    pub fn get_connection(&self) -> std::sync::MutexGuard<Connection> {
        self.connection.lock().unwrap()
    }

    /// 执行数据库迁移
    pub fn run_migrations(&self) -> AppResult<()> {
        let conn = self.get_connection();
        
        // 创建剪贴板历史记录表
        conn.execute(
            "CREATE TABLE IF NOT EXISTS clips (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                content     TEXT NOT NULL,
                created_at  TEXT NOT NULL
            )",
            [],
        )?;
        
        Ok(())
    }
} 