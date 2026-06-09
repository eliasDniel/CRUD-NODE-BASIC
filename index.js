import express from 'express';
import fs from 'fs';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());
const readData = () => {
    try {
        const books = fs.readFileSync('db.json');
        return JSON.parse(books);
    } catch (error) {
        res.status(500).json({ message: error.message });

    }
}

const writeData = (data) => {
    try {
        fs.writeFileSync('db.json', JSON.stringify(data));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

app.get('/books', (req, res) => {
    try {
        const booksData = readData();
        res.json(booksData.books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/books/:id', (req, res) => {
    try {
        const booksData = readData();
        const book = booksData.books.find(book => book.id === parseInt(req.params.id));
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/books', (req, res) => {
    try {
        const booksData = readData();
        const body = req.body;
        const newBook = {
            id: booksData.books.length + 1,
            ...body
        };
        booksData.books.push(newBook);
        writeData(booksData);
        res.status(201).json({ message: 'Book created successfully' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/books/:id', (req, res) => {
    try {
        const booksData = readData();
        const book = booksData.books.findIndex(book => book.id === parseInt(req.params.id));
        booksData.books[book] = { ...booksData.books[book], ...req.body };
        writeData(booksData);
        res.json({ message: 'Book updated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/books/:id', (req, res) => {
    try {
        const booksData = readData();
        booksData.books = booksData.books.filter(book => book.id !== parseInt(req.params.id));
        writeData(booksData);
        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});