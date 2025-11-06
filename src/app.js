import express from 'express';

const app = express();

const PORT = 3000;

import product from './route/product.js';

app.use(express.json());

app.use('/product', product)

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})