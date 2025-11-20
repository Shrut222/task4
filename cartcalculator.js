const express = require("express");
const app = express();

app.use(express.json()); // to read JSON body

app.post("/cart/total", (req, res) => {
    const items = req.body.items;

    // If items missing
    if (!items || !Array.isArray(items)) {
        return res.status(400).json({ error: "Items array is required" });
    }

    let total = 0;

    // Loop through each item
    for (let item of items) {
        total += item.price * item.qty;
    }

    res.json({ total: total });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
