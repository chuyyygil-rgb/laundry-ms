CREATE DATABASE IF NOT EXISTS washhub_db;
USE washhub_db;

CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(100),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(20) NOT NULL UNIQUE,
    customer_id INT NOT NULL,
    service_type ENUM('Wash & Fold', 'Wash & Iron', 'Dry Clean', 'Express') NOT NULL DEFAULT 'Wash & Fold',
    weight DECIMAL(5,2) NOT NULL,
    cost DECIMAL(10,2) NOT NULL,
    status ENUM('Pending', 'Washing', 'Drying', 'Ready', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Pending',
    due_time DATETIME,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

-- Seed data
INSERT INTO customers (name, phone, email, address) VALUES
('John Doe', '09171234567', 'john@email.com', '123 Rizal St, Manila'),
('Sarah Smith', '09281234567', 'sarah@email.com', '456 Mabini Ave, Quezon City'),
('Maria Clara', '09391234567', 'maria@email.com', '789 Bonifacio Blvd, Makati'),
('Robert Fox', '09501234567', 'robert@email.com', '321 Luna St, Pasig');

INSERT INTO orders (order_id, customer_id, service_type, weight, cost, status, due_time) VALUES
('#LX-99', 1, 'Wash & Fold', 4.20, 147.00, 'Washing', DATE_ADD(NOW(), INTERVAL 2 HOUR)),
('#LX-102', 2, 'Wash & Fold', 8.50, 297.50, 'Pending', DATE_ADD(NOW(), INTERVAL 4 HOUR)),
('#LX-105', 3, 'Dry Clean', 3.00, 180.00, 'Pending', DATE_ADD(NOW(), INTERVAL 6 HOUR)),
('#LX-88', 4, 'Wash & Iron', 6.00, 270.00, 'Ready', DATE_SUB(NOW(), INTERVAL 1 HOUR));
