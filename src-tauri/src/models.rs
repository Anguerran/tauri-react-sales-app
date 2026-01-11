// src/models.rs
use crate::schema::{articles, orders};
use diesel::prelude::*;
use serde::{Deserialize, Serialize};

#[derive(Queryable, Selectable, Identifiable, Serialize, Deserialize, Debug)]
#[diesel(table_name = articles)]
pub struct Article {
    pub id: i32,
    pub designation: String,
    pub price: f64,
    pub description: String,
    pub created_at: String,
}

#[derive(Queryable, Selectable, Identifiable, Associations, Serialize, Deserialize, Debug)]
#[diesel(belongs_to(Article))] // This links Order to Article via article_id
#[diesel(table_name = orders)]
pub struct Order {
    pub id: i32,
    pub quantity: i32,
    pub order_date: String,
    pub article_id: i32,
}

#[derive(Insertable, Deserialize)]
#[diesel(table_name = orders)]
pub struct NewOrder {
    pub quantity: i32,
    pub article_id: i32,
}

#[derive(Insertable, Deserialize)]
#[diesel(table_name = articles)]
pub struct NewArticle {
    pub designation: String,
    pub price: f64,
    pub description: String,
}
