
const express = require('express');
const app = express();  


const itemRoutes = require('./routes/items');

app.use(express.json());

app.use('/items', itemRoutes);

app.listen(3000, function (){ 
    console.log('Server is listening on port 3000');
});

