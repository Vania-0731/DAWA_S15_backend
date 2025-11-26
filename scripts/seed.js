const sequelize = require('../src/config/database');
const { User, Category, Product } = require('../src/models');

async function seed() {
    try {
        console.log('🔄 Conectando a la base de datos...');
        await sequelize.authenticate();
        console.log('✅ Conectado a la base de datos');

        console.log('🔄 Creando tablas...');
        await sequelize.sync({ force: true });
        console.log('✅ Tablas creadas');

        console.log('🔄 Insertando categorías...');
        const categories = await Category.bulkCreate([
            { nombre: 'Electrónica', descripcion: 'Dispositivos electrónicos y accesorios' },
            { nombre: 'Ropa', descripcion: 'Prendas de vestir y accesorios de moda' },
            { nombre: 'Hogar', descripcion: 'Artículos para el hogar y decoración' },
            { nombre: 'Deportes', descripcion: 'Equipamiento deportivo y fitness' },
            { nombre: 'Libros', descripcion: 'Libros físicos y digitales' }
        ]);
        console.log('✅ Categorías creadas:', categories.length);

        console.log('🔄 Creando usuario admin...');
        const admin = await User.create({
            nombre: 'Administrador',
            email: 'admin@marketplace.com',
            password: 'admin123',
            rol: 'ADMIN'
        });
        console.log('✅ Admin creado');

        console.log('🔄 Insertando productos...');
        const products = await Product.bulkCreate([
            {
                nombre: 'Laptop HP Pavilion',
                precio: 899.99,
                descripcion: 'Laptop HP con procesador Intel i5, 8GB RAM, 256GB SSD',
                imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
                categoryId: 1
            },
            {
                nombre: 'iPhone 14 Pro',
                precio: 1299.99,
                descripcion: 'Smartphone Apple iPhone 14 Pro con cámara de 48MP',
                imageUrl: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=500',
                categoryId: 1
            },
            {
                nombre: 'Camiseta Deportiva Nike',
                precio: 29.99,
                descripcion: 'Camiseta deportiva transpirable',
                imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
                categoryId: 2
            },
            {
                nombre: 'Jeans Levis 501',
                precio: 79.99,
                descripcion: 'Jeans clásicos Levis 501',
                imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
                categoryId: 2
            },
            {
                nombre: 'Lámpara LED Moderna',
                precio: 45.50,
                descripcion: 'Lámpara LED para escritorio',
                imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
                categoryId: 3
            },
            {
                nombre: 'Sofá 3 Plazas',
                precio: 599.99,
                descripcion: 'Sofá cómodo de 3 plazas',
                imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
                categoryId: 3
            },
            {
                nombre: 'Bicicleta de Montaña',
                precio: 450.00,
                descripcion: 'Bicicleta 21 velocidades',
                imageUrl: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=500',
                categoryId: 4
            },
            {
                nombre: 'Mancuernas 10kg',
                precio: 35.99,
                descripcion: 'Par de mancuernas 10kg',
                imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500',
                categoryId: 4
            },
            {
                nombre: 'El Principito',
                precio: 12.99,
                descripcion: 'Libro clásico ilustrado',
                imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
                categoryId: 5
            },
            {
                nombre: 'Cien Años de Soledad',
                precio: 18.50,
                descripcion: 'Obra de García Márquez',
                imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
                categoryId: 5
            }
        ]);
        console.log('✅ Productos creados:', products.length);

        console.log('\n🎉 ¡Seed completado exitosamente!\n');
        console.log('📧 Email: admin@marketplace.com');
        console.log('🔑 Password: admin123\n');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error al ejecutar seed:', error);
        process.exit(1);
    }
}

seed();
