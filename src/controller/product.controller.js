import prisma from '../prismaClient.js';

// Create Product
export const createProduct = async (req, res) => {
    const { name, price, stock } = req.body;
    const newProduct = await prisma.product.create({
        data: {
            name,
            price,
            stock,
        },
    });
    res.status(201).json(newProduct);
}

// Get All Products
export const getAllProducts = async (req, res) => {
    const products = await prisma.product.findMany();
    res.status(200).json(products);
};

// Get Product By ID
export const getProductById = async (req, res) => {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
        where: { id: parseInt(id) },
    });
    //Si el product no se encuentra va a devolver el error 404
    if (!product) {
        return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.status(200).json(product);
}

// Update Product  
export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, stock } = req.body;
    const updateProduct = await prisma.product.update({
        where: { id: parseInt(id) },
        data: { name, price, stock },
    });
    res.status(200).json(updateProduct);
}

//  Delete Product
export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    await prisma.product.delete({
        where: { id: parseInt(id) },
    })
    res.status(204).send();
}