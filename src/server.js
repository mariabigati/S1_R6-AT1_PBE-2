import express from 'express';
import path from 'path';
import 'dotenv/config';
import Routes from './routes/routes.js';
import { initializeDatabase } from './configs/Database.js';

const app = express()
app.use(Routes);
app.use('/images', express.static(path.resolve('uploads/images')));

initializeDatabase().then(() => {
    app.listen(process.env.SERVER_PORT, () => {
        console.log(`Servidor rodando em ${process.env.SERVER_PORT}`);
    });
}).catch(err => {
    console.error("Erro ao inicializar o banco de dados:", err);
});