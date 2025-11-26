const Product = require('../models/Product');
const Category = require('../models/Category');

exports.getAllProducts = async (req, res) => {
    try {
        const { categoryId } = req.query;
        const where = {};
        
        if (categoryId) {
            where.categoryId = categoryId;
        }

        const products = await Product.findAll({
            where,
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'nombre']
            }]
        });
        res.json({ success: true, message: 'Productos obtenidos correctamente', data: products });
    } catch (error) {
        console.error('Error al obtener productos:', error);
        res.status(500).json({ success: false, message: 'Error al obtener productos', data: null });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'nombre']
            }]
        });
        if (!product) {   
            return res.status(404).json({ success: false, message: 'Producto no encontrado', data: null });
        }
        res.json({ success: true, message: 'Producto obtenido correctamente', data: product });
    } catch (error) {
        console.error('Error al obtener producto:', error);
        res.status(500).json({ success: false, message: 'Error al obtener el producto', data: null });
    }
};


exports.createProduct = async (req, res) => {
    try {
        const { nombre, precio, descripcion, imageUrl, categoryId } = req.body;

        if (!nombre || !precio) {
            return res.status(400).json({
                success: false,
                message: 'Nombre y precio son obligatorios',
                data: null
            });
        }
        if (precio <= 0) {
            return res.status(400).json({
                success: false,
                message: 'El precio debe ser un valor positivo',
                data: null
            });
        }

        if (categoryId) {
            const category = await Category.findByPk(categoryId);
            if (!category) {
                return res.status(400).json({
                    success: false,
                    message: 'Categoría no encontrada',
                    data: null
                });
            }
        }

        const product = await Product.create({
            nombre,
            precio,
            descripcion,
            imageUrl,
            categoryId
        });

        const productWithCategory = await Product.findByPk(product.id, {
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'nombre']
            }]
        });

        res.status(201).json({
            success: true,
            message: 'Producto creado correctamente',
            data: productWithCategory
        });
    } catch (error) {
        console.error('Error al crear el producto:', error);
        res.status(500).json({
            success: false,
            message: 'Error al crear el producto',
            data: null
        });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { nombre, precio, descripcion, imageUrl, categoryId } = req.body;
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado',
                data: null
            });
        }

        if (precio && precio <= 0) {
            return res.status(400).json({
                success: false,
                message: 'El precio debe ser un valor positivo',
                data: null
            });
        }

        if (categoryId) {
            const category = await Category.findByPk(categoryId);
            if (!category) {
                return res.status(400).json({
                    success: false,
                    message: 'Categoría no encontrada',
                    data: null
                });
            }
        }

        await product.update({ nombre, precio, descripcion, imageUrl, categoryId });

        const productWithCategory = await Product.findByPk(product.id, {
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'nombre']
            }]
        });

        res.json({
            success: true,
            message: 'Producto actualizado correctamente',
            data: productWithCategory
        });
    } catch (error) {
        console.error('Error al actualizar el producto:', error);
        res.status(500).json({
            success: false,
            message: 'Error al actualizar el producto',
            data: null
        });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product){
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado',
                data: null
            });
        }

        await product.destroy();

        res.json({
            success: true,
            message: 'Producto eliminado correctamente',
            data: null
        });
    } catch (error){
        console.error('Error al eliminar el producto:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar el producto',
            data: null
        });
    }
};
