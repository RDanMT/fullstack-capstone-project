const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const giftRoutes = require('./giftRoutes');
const searchRoutes = require('./searchRoutes');

app.use('/', giftRoutes);

// Task 7: Route serving /api/search
app.use('/', searchRoutes);

app.get('/', (req, res) => {
    res.send('GiftLink Backend Server is running');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
