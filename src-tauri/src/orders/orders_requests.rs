use diesel::prelude::*;
use crate::models::{Order, NewOrder};
use crate::establish_connection;

// ==========================================
// CREATE (Returns the new Order)
// ==========================================

#[tauri::command]
pub fn create_order(qty: i32, target_article_id: i32) -> Result<Order, String> {
    use crate::schema::orders::dsl::{orders as table, id};
    let mut conn = establish_connection();

    let new_row = NewOrder { 
        quantity: qty, 
        article_id: target_article_id 
    };

    // 1. Insert
    diesel::insert_into(table)
        .values(&new_row)
        .execute(&mut conn)
        .map_err(|e| e.to_string())?;

    // 2. Return the created item (newest)
    table.order(id.desc())
        .first::<Order>(&mut conn)
        .map_err(|e| e.to_string())
}

// ==========================================
// UPDATE (Returns the updated Order)
// ==========================================

#[tauri::command]
pub fn update_order_quantity(target_id: i32, new_qty: i32) -> Result<Order, String> {
    use crate::schema::orders::dsl::{orders as table, quantity};
    let mut conn = establish_connection();

    // 1. Update
    diesel::update(table.find(target_id))
        .set(quantity.eq(new_qty))
        .execute(&mut conn)
        .map_err(|e| e.to_string())?;

    // 2. Return the item as it looks now
    table.find(target_id)
        .first::<Order>(&mut conn)
        .map_err(|e| e.to_string())
}

// ==========================================
// DELETE (Returns the deleted Order)
// ==========================================

#[tauri::command]
pub fn delete_order(target_id: i32) -> Result<Order, String> {
    use crate::schema::orders::dsl::*;
    let mut conn = establish_connection();

    // 1. Fetch copy first
    let item = orders.find(target_id)
        .first::<Order>(&mut conn)
        .map_err(|e| e.to_string())?;

    // 2. Delete
    diesel::delete(orders.find(target_id))
        .execute(&mut conn)
        .map_err(|e| e.to_string())?;

    Ok(item)
}

// ==========================================
// READ / FIND
// ==========================================

#[tauri::command]
pub fn get_all_orders() -> Result<Vec<Order>, String> {
    use crate::schema::orders::dsl::*;
    let mut conn = establish_connection();

    orders
        .load::<Order>(&mut conn)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_orders_by_article(target_article_id: i32) -> Result<Vec<Order>, String> {
    use crate::schema::orders::dsl::*;
    let mut conn = establish_connection();

    orders
        .filter(article_id.eq(target_article_id))
        .load::<Order>(&mut conn)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_order_by_id(target_id: i32) -> Result<Order, String> {
    use crate::schema::orders::dsl::*;
    let mut conn = establish_connection();

    orders
        .find(target_id)
        .first::<Order>(&mut conn)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_orders_by_date(search_date: String) -> Result<Vec<Order>, String> {
    use crate::schema::orders::dsl::*;
    let mut conn = establish_connection();

    // The pattern for LIKE
    let pattern = format!("%{}%", search_date);

    orders
        .filter(diesel::dsl::sql::<diesel::sql_types::Bool>(
            "strftime('%Y-%m-%d %H:%M:%S', order_date) LIKE "
        ).bind::<diesel::sql_types::Text, _>(pattern))
        .load::<Order>(&mut conn)
        .map_err(|e| e.to_string())
}