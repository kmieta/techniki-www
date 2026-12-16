import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Serwer dziala');
});


app.listen(PORT, (err) => {
 if (err) throw err;
 console.log(`Serwer: http://localhost:${PORT}`);
});