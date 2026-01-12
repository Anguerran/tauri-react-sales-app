// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
// src/lib.rs
pub mod articles;
pub mod models;
pub mod orders;
pub mod schema;

use diesel::prelude::*;
use diesel::sqlite::SqliteConnection;
use dotenvy::dotenv;
use std::env;

// Helper to get a database connection
pub fn establish_connection() -> SqliteConnection {
    dotenv().ok();
    let database_url = env::var("DATABASE_URL").expect("DATABASE_URL must be set");
    SqliteConnection::establish(&database_url)
        .unwrap_or_else(|_| panic!("Error connecting to {}", database_url))
}

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]

pub fn run() {
    use crate::articles::articles_requests::*;
    use crate::orders::orders_requests::*;
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            greet,
            create_article,
            update_article,
            delete_article,
            get_all_articles,
            get_article_by_id,
            get_articles_by_date,
            create_order,
            update_order_quantity,
            delete_order,
            get_all_orders,
            get_order_by_id,
            get_orders_by_article,
            get_orders_by_date
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
