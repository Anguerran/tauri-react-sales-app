-- Your SQL goes here
CREATE TABLE articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    designation TEXT NOT NULL,
    price DECIMAL(10, 2) CHECK (price >= 0) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);