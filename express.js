import express from 'express';

const app = express();

app.use(express.json());

app.get('/api/test', (req, res) => {
    res.status(200).json({ message: 'Hello from Express!' });
});

export default app;
