const express = require('express');

let PORT = 4000;

application.use(express.json());
let groc = [
    {
    id: 1,
 name: "Basmati Rice",
 category: "Grains",
 unit: "1 kg",
 price: 120,
 stock: 50
},
{
    id:2,
    name:"Ramen",
    category: "Snacks",
    unit:"3",
    price: 80,
},
{
    id: 3,
    name: "dal",
    category: "Pulses",
    unit: "2 kg",
    price: 120
}
]

app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to Neighbourhood Grocery Store</h1>");
})

app.get("/timings", (req, res) => {
    res.send(`
        <h1>Neighbourhood Grocery Store</h1>
        <h2>Opening Hours</h2>
        <p>Monday to Saturday: 9 AM - 9 PM</p>
        <p>Sunday: 10 AM - 6 PM</p>
    `);
});

app.get("/items", (req, res) => {
    res.status(200).json(items);
});

app.get("/items/low-stock", (req, res) => {
    const lowStock = items.filter(item => item.stock < 10);
    res.json(lowStock);
})

const newItem = {
        id: Number(id),
        name,
        category,
        unit,
        price,
        stock
    };

    items.push(newItem);

    res.status(201).json({
        message: "Item added successfully",
        item: newItem
    });
app.put("/items/:id", (req, res) => {
    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

})
app.delete("/items/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    const deletedItem = items.splice(index, 1);

    res.status(200).json({
        message: "Item deleted successfully",
        item: deletedItem[0]
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


    res.status(500).json({
        message: "Internal Server Error"
    });


app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:'$PORT'`);
});