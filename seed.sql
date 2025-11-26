-- Insertar categorías
INSERT INTO categories (nombre, descripcion, createdAt, updatedAt) VALUES
('Electrónica', 'Dispositivos electrónicos y accesorios', NOW(), NOW()),
('Ropa', 'Prendas de vestir y accesorios de moda', NOW(), NOW()),
('Hogar', 'Artículos para el hogar y decoración', NOW(), NOW()),
('Deportes', 'Equipamiento deportivo y fitness', NOW(), NOW()),
('Libros', 'Libros físicos y digitales', NOW(), NOW());

-- Insertar usuario admin
-- Email: admin@marketplace.com
-- Password: admin123
-- Reemplaza el hash con el que ya tienes
INSERT INTO users (nombre, email, password, rol, createdAt, updatedAt) VALUES
('Administrador', 'admin@marketplace.com', '$2a$08$KFNjEUgJ/AhaaonLmP21Yu.hwTCnr1/3C5ALTQu681uJd6FeUN4D2', 'ADMIN', NOW(), NOW());

-- Insertar productos de ejemplo
INSERT INTO products (nombre, precio, descripcion, imageUrl, categoryId, createdAt, updatedAt) VALUES
('Laptop HP Pavilion', 899.99, 'Laptop HP con procesador Intel i5, 8GB RAM, 256GB SSD', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500', 1, NOW(), NOW()),
('iPhone 14 Pro', 1299.99, 'Smartphone Apple iPhone 14 Pro con cámara de 48MP', 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=500', 1, NOW(), NOW()),
('Camiseta Deportiva Nike', 29.99, 'Camiseta deportiva transpirable', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', 2, NOW(), NOW()),
('Jeans Levis 501', 79.99, 'Jeans clásicos Levis 501', 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', 2, NOW(), NOW()),
('Lámpara LED Moderna', 45.50, 'Lámpara LED para escritorio', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500', 3, NOW(), NOW()),
('Sofá 3 Plazas', 599.99, 'Sofá cómodo de 3 plazas', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500', 3, NOW(), NOW()),
('Bicicleta de Montaña', 450.00, 'Bicicleta 21 velocidades', 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=500', 4, NOW(), NOW()),
('Mancuernas 10kg', 35.99, 'Par de mancuernas 10kg', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500', 4, NOW(), NOW()),
('El Principito', 12.99, 'Libro clásico ilustrado', 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500', 5, NOW(), NOW()),
('Cien Años de Soledad', 18.50, 'Obra de García Márquez', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500', 5, NOW(), NOW());
