// 1. GET/items - render a list of shopping items 
// 2. POST/items - accept JSON data and add it to the shopping list 
// 3. GET/items/:name - display a single item's name and price 
// 4. PATCH/items/:name - modify a single name's item and/or price 
// 5. DELETE/items/:name - allows deletion of a specific item from the array 


const express = require('express');
const router = new express.Router();

const items = require('../fakeDb');


//1. GET/items 
router.get('/', function (req, res) {
    res.json(items);
});

module.exports = router;


//2. POST/items
router.post('/', function (req, res) {
    const newItem = {
        name: req.body.name,
        price: req.body.price
    }; 
    items.push(newItem);
    
    res.status(201).json({ added: newItem} );
}); 

//3. GET/items/:name
router.get('/:name', function (req, res) {
    const findItem = items.find(item => item.name === req.params.name);
    if (findItem === undefined || !findItem) {
        return res.status(404).json({ error: "Item not found" });
    }
    res.json(findItem);
}); 


//4. PATCH/items/:name
router.patch('/:name', function (req, res) {
    const findItem = items.find(item => item.name === req.params.name);

    if (findItem === undefined || !findItem) {
        return res.status(404).json({ error: "Item not found" });
    }

    findItem.name = req.body.name || findItem.name;
    findItem.price = req.body.price || findItem.price;

    res.json({ updated: findItem });
}); 


//5. DELETE/items/:name
router.delete('/:name', function (req, res) {
    const index = items.findIndex(item => item.name === req.params.name); 

    if (index === -1) {
        return res.status(404).json({ error: "Item not found" });
    }

    items.splice(index, 1);
    res.json({ message: "Deleted" });
}); 
