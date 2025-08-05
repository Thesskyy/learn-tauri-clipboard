/**
 * 剪贴板数据模型
 */
use serde::{Deserialize, Serialize};

/// 剪贴板内容类型
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type", content = "data")]
pub enum ClipContent {
    #[serde(rename = "text")]
    Text(String),
    
    #[serde(rename = "image")]
    Image {
        data: String,
        filename: Option<String>,
        size: Option<u64>,
    },
    
    #[serde(rename = "rich_text")]
    RichText { 
        data: String, 
        html: String 
    },
}

/// 剪贴板历史记录项
#[derive(Debug, Clone, Serialize)]
pub struct ClipItem {
    pub id: i64,
    pub content: ClipContent,
    pub created_at: String,
}

impl ClipItem {
    /// 创建新的剪贴板项
    pub fn new(id: i64, content: ClipContent, created_at: String) -> Self {
        Self {
            id,
            content,
            created_at,
        }
    }
} 