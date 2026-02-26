const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Mock Data
const categories = [
    { id: 1, name: "Eyeglasses", image: "https://static.lenskart.com/media/desktop/img/Apr22/a2.png" },
    { id: 2, name: "Zero Power", image: "https://static.lenskart.com/media/desktop/img/Apr22/b2.png" },
    { id: 3, name: "Contact Lenses", image: "https://static1.lenskart.com/media/desktop/img/Sep21/clense.png" },
    { id: 4, name: "Kids Glasses", image: "https://static1.lenskart.com/media/desktop/img/Sep21/kids.png" },
    { id: 5, name: "Sunglasses", image: "https://static.lenskart.com/media/desktop/img/Apr22/e2.png" },
    { id: 6, name: "Progressive", image: "https://static.lenskart.com/media/desktop/img/June22/prog11.jpg" }
];

const navLinks = [
    "EYEGLASSES", "SCREEN GLASSES", "KIDS GLASSES", "CONTACT LENSES", "SUNGLASSES", "HOME EYE-TEST", "STORE LOCATOR", "SALE"
];

app.get('/', (req, res) => {
    res.send('Lenskart Clone API');
});

app.get('/api/categories', (req, res) => {
    res.json(categories);
});

app.get('/api/nav', (req, res) => {
    res.json(navLinks);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
