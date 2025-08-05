/**
 * 剪贴板业务服务层
 */
use arboard::Clipboard;
use chrono::Utc;
use rusqlite::params;
use crate::{
    models::{ClipContent, ClipItem},
    database::Database,
    utils::AppResult,
};

/// 剪贴板服务
pub struct ClipboardService;

impl ClipboardService {
    /// 读取剪贴板文本
    pub fn read_text() -> AppResult<String> {
        let mut clipboard = Clipboard::new()?;
        let text = clipboard.get_text()?;
        Ok(text)
    }

    /// 写入剪贴板文本
    pub fn write_text(text: String) -> AppResult<()> {
        let mut clipboard = Clipboard::new()?;
        clipboard.set_text(text)?;
        Ok(())
    }

    /// 保存剪贴板内容到数据库
    pub fn save_to_database(text: String, db: &Database) -> AppResult<()> {
        let now = Utc::now().to_rfc3339();
        let content = ClipContent::Text(text);
        let content_json = serde_json::to_string(&content)?;
        
        let conn = db.get_connection();
        conn.execute(
            "INSERT INTO clips (content, created_at) VALUES (?1, ?2)",
            params![content_json, now],
        )?;
        
        Ok(())
    }

    /// 从数据库获取历史记录
    pub fn get_history(db: &Database) -> AppResult<Vec<ClipItem>> {
        let conn = db.get_connection();
        let mut stmt = conn.prepare(
            "SELECT id, content, created_at FROM clips ORDER BY id DESC LIMIT 50"
        )?;

        let rows = stmt.query_map([], |row| {
            let id: i64 = row.get(0)?;
            let content_str: String = row.get(1)?;
            let created_at: String = row.get(2)?;
            
            // 尝试解析 JSON，如果失败则当作纯文本处理（向后兼容）
            let content = match serde_json::from_str::<ClipContent>(&content_str) {
                Ok(parsed_content) => parsed_content,
                Err(_) => ClipContent::Text(content_str), // 向后兼容旧数据
            };
            
            Ok(ClipItem::new(id, content, created_at))
        })?;

        Ok(rows.filter_map(Result::ok).collect())
    }
} 