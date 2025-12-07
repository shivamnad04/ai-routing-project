
/* query to create and seed the database ai_routing with sample data in MySQL */


CREATE DATABASE IF NOT EXISTS ai_routing;
USE ai_routing;


DROP TABLE IF EXISTS employees;
CREATE TABLE employees (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
joined DATE,
position VARCHAR(100),
salary DECIMAL(10,2)
);


INSERT INTO employees (name, joined, position, salary) VALUES
('Asha Patel','2025-10-01','Engineer',55000.00),
('Rahul Singh','2025-11-15','Designer',48000.00),
('Maya Rao','2025-09-20','Product Manager',75000.00),
('Vikram Sharma','2025-11-05','Engineer',60000.00),
('Sneha Gupta','2025-08-30','HR',42000.00);


DROP TABLE IF EXISTS orders;
CREATE TABLE orders (
id INT AUTO_INCREMENT PRIMARY KEY,
customer VARCHAR(100),
total DECIMAL(10,2),
created_at DATE
);


INSERT INTO orders (customer, total, created_at) VALUES
('Acme Corp', 1200.00, '2025-11-02'),
('Beta LLC', 450.00, '2025-10-10'),
('Gamma Traders', 780.00, '2025-11-22'),
('Delta Co', 560.00, '2025-09-15'),
('Epsilon Inc', 1500.00, '2025-11-28');