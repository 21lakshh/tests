import express from 'express';
import { prisma } from './db';
export const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.post("/sum", async (req, res) => {
    const { a, b } = req.body;

    if (a > 10000 || b > 10000) {
        return res.status(422).json({ message: "Sorry we dont accept big numbers" })
    }

    const result = a + b;

    const response = await prisma.sum.create({
        data: {
            a,
            b,
            result
        },
        select: { id: true }
    })
    res.json({ sum: result, id: response.id });

})

app.post('/multiply', async (req, res) => {
    const { a, b } = req.body;
    const result = a * b;

    if (a > 10000 || b > 10000) {
        return res.status(422).json({ message: "Sorry we dont accept big numbers" })
    }

    const response = await prisma.multiply.create({
        data: {
            a,
            b,
            result
        },
        select: { id: true }
    })
    res.json({ product: result, id: response.id });
})

// dont add app.listen here as tests will import this file and also start the server