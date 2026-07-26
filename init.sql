-- init.sql

-- Create the users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL, -- UNIQUE is required here!
    phone_number VARCHAR(20),
    password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the upgraded products table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    category VARCHAR(100),
    brand VARCHAR(100),
    discount_percentage NUMERIC(5, 2),
    rating NUMERIC(3, 2),
    availability_status VARCHAR(50),
    thumbnail TEXT,
    images JSONB,
    dimensions JSONB,
    warranty_information TEXT,
    shipping_information TEXT,
    return_policy TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Recreate the cart table to link to the new products table
CREATE TABLE cart (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) REFERENCES users(email) ON DELETE CASCADE,
    product_id INT REFERENCES products(id) ON DELETE CASCADE,
    quantity INT DEFAULT 1,
    UNIQUE(email, product_id) 
);