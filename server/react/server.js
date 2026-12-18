
import express from 'express';

const app = express();

const PORT = 3000;

// Serve frontend files
app.use(express.static('public'));

app.listen(PORT, () => {
    console.log(`MediConnect running at http://localhost:${PORT}`);
});

