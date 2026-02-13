const fs = require('fs');
const path = require('path');


const dataPath = path.join(__dirname, '../data/products.json');


const readProductsFromFile = () => {
    try {
        const data = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Ошибка чтения файла:', error);
        return [];
    }
};


const writeProductsToFile = (products) => {
    try {
        fs.writeFileSync(dataPath, JSON.stringify(products, null, 4), 'utf8');
        return true;
    } catch (error) {
        console.error('Ошибка записи в файл:', error);
        return false;
    }
};


const getAllProducts = (req, res) => {
    const products = readProductsFromFile();
    res.json(products);
};

const getProductById = (req, res) => {
    const products = readProductsFromFile();
    const productId = parseInt(req.params.id);
    
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        return res.status(404).json({ error: 'Товар с указанным ID не найден' });
    }
    
    res.json(product);
};


const createProduct = (req, res) => {
    const { name, price } = req.body;
    
    
    if (!name || !price) {
        return res.status(400).json({ error: 'Необходимо указать название (name) и цену (price)' });
    }
    
    if (isNaN(price) || price < 0) {
        return res.status(400).json({ error: 'Цена должна быть положительным числом' });
    }
    
    const products = readProductsFromFile();
    
   
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    
    const newProduct = {
        id: newId,
        name: name.trim(),
        price: Number(price)
    };
    
    products.push(newProduct);
    
    if (writeProductsToFile(products)) {
        res.status(201).json(newProduct);
    } else {
        res.status(500).json({ error: 'Ошибка при сохранении товара' });
    }
};


const updateProduct = (req, res) => {
    const productId = parseInt(req.params.id);
    const { name, price } = req.body;
    
    
    if (name === undefined && price === undefined) {
        return res.status(400).json({ error: 'Необходимо указать хотя бы одно поле для обновления (name или price)' });
    }
    
   
    if (price !== undefined && (isNaN(price) || price < 0)) {
        return res.status(400).json({ error: 'Цена должна быть положительным числом' });
    }
    
    const products = readProductsFromFile();
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Товар с указанным ID не найден' });
    }
    
   
    if (name !== undefined) {
        products[productIndex].name = name.trim();
    }
    
    if (price !== undefined) {
        products[productIndex].price = Number(price);
    }
    
    if (writeProductsToFile(products)) {
        res.json(products[productIndex]);
    } else {
        res.status(500).json({ error: 'Ошибка при обновлении товара' });
    }
};


const deleteProduct = (req, res) => {
    const productId = parseInt(req.params.id);
    
    let products = readProductsFromFile();
    const productExists = products.some(p => p.id === productId);
    
    if (!productExists) {
        return res.status(404).json({ error: 'Товар с указанным ID не найден' });
    }
    
    
    products = products.filter(p => p.id !== productId);
    
    if (writeProductsToFile(products)) {
        res.json({ message: 'Товар успешно удален' });
    } else {
        res.status(500).json({ error: 'Ошибка при удалении товара' });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};