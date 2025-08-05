/**
 * 应用配置模块
 */
use tauri::{Manager, App};
use rusqlite::Connection;
use crate::{
    database::Database,
    utils::AppResult,
};

/// 应用配置
pub struct AppConfig;

impl AppConfig {
    /// 初始化数据库
    pub fn init_database(app: &App) -> AppResult<Database> {
        let mut db_path = app.path().app_data_dir()?;
        std::fs::create_dir_all(&db_path)?;
        db_path.push("history.db");

        let connection = Connection::open(db_path)?;
        let database = Database::new(connection);
        
        // 运行数据库迁移
        database.run_migrations()?;
        
        Ok(database)
    }

    /// 设置应用状态
    pub fn setup_app_state(app: &App) -> AppResult<()> {
        let database = Self::init_database(app)?;
        app.manage(database);
        Ok(())
    }
} 