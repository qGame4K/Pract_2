const express = require('express');
const app = express();
const port = 3000;


const productRoutes = require('./routes/products');


const logger = require('./middleware/logger');


app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 


app.use(logger);

app.get('/', (req, res) => {
    res.json({
        message: 'API для управления товарами',
        endpoints: {
            getAll: 'GET /products',
            getOne: 'GET /products/:id',
            create: 'POST /products',
            update: 'PATCH /products/:id',
            delete: 'DELETE /products/:id'
        }
    });
});


app.use('/products', productRoutes);


app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});


app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});