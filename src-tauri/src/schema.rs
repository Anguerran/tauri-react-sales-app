// @generated automatically by Diesel CLI.

diesel::table! {
    articles (id) {
        id -> Integer,
        designation -> Text,
        price -> Double,
        description -> Text,
        created_at -> Timestamp,
    }
}

diesel::table! {
    orders (id) {
        id -> Integer,
        quantity -> Integer,
        order_date -> Timestamp,
        article_id -> Integer,
    }
}

diesel::joinable!(orders -> articles (article_id));

diesel::allow_tables_to_appear_in_same_query!(articles, orders,);
