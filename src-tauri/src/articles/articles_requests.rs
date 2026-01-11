use diesel::prelude::*;
use crate::models::{Article, NewArticle};
use crate::establish_connection;

// ==========================================
// CREATE & UPDATE (Modification)
// ==========================================

#[tauri::command]
pub fn create_article(designation: String, price: f64, description: String) -> Result<Article, String> {
    use crate::schema::articles::dsl::{articles as table, id};
    let mut conn = establish_connection();
    print!("{}", designation);
    print!("{}", description);
    print!("{}", price);

    let new_row = NewArticle { designation, price, description };
    // 1. Insert the new record
    diesel::insert_into(table)
        .values(&new_row)
        .execute(&mut conn)
        .map_err(|e| e.to_string())?;

    // 2. Return the item just created (the one with the highest ID)
    table.order(id.desc())
        .first::<Article>(&mut conn)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn update_article(target_id: i32, new_price: f64, new_designation: String) -> Result<Article, String> {
    use crate::schema::articles::dsl::{articles as table, price, designation};
    let mut conn = establish_connection();

    // 1. Perform update
    diesel::update(table.find(target_id))
        .set((
            price.eq(new_price),
            designation.eq(new_designation)
        ))
        .execute(&mut conn)
        .map_err(|e| e.to_string())?;

    // 2. Return the item as it looks after the update
    table.find(target_id)
        .first::<Article>(&mut conn)
        .map_err(|e| e.to_string())
}

// ==========================================
// DELETE
// ==========================================

#[tauri::command]
pub fn delete_article(target_id: i32) -> Result<Article, String> {
    use crate::schema::articles::dsl::*;
    let mut conn = establish_connection();

    // 1. Fetch a copy before it is deleted
    let item = articles.find(target_id)
        .first::<Article>(&mut conn)
        .map_err(|e| e.to_string())?;

    // 2. Delete the record
    diesel::delete(articles.find(target_id))
        .execute(&mut conn)
        .map_err(|e| e.to_string())?;

    // 3. Return the copy so the UI knows exactly what was removed
    Ok(item)
}

// ==========================================
// READ / FIND (Search)
// ==========================================

#[tauri::command]
pub fn get_all_articles() -> Result<Vec<Article>, String> {
    use crate::schema::articles::dsl::*;
    let mut conn = establish_connection();

    articles
        .load::<Article>(&mut conn)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_article_by_id(target_id: i32) -> Result<Article, String> {
    use crate::schema::articles::dsl::*;
    let mut conn = establish_connection();

    articles
        .find(target_id)
        .first::<Article>(&mut conn)
        .map_err(|e| e.to_string())
}
#[tauri::command]
pub fn get_articles_by_date(search_date: String) -> Result<Vec<Article>, String> {
    use crate::schema::articles::dsl::*;
    let mut conn = establish_connection();

    // The pattern for LIKE
    let pattern = format!("%{}%", search_date);

    articles
        .filter(diesel::dsl::sql::<diesel::sql_types::Bool>(
            "strftime('%Y-%m-%d %H:%M:%S', created_at) LIKE "
        ).bind::<diesel::sql_types::Text, _>(pattern))
        .load::<Article>(&mut conn)
        .map_err(|e| e.to_string())
}