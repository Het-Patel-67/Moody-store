const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });

const wishlistSchema = new mongoose.Schema({
    name: String,
    price: Number,
    image: String,
    size: String,
    art: String
});

const wishlist = mongoose.model('wishlist', wishlistSchema);

const orderSchema = new mongoose.Schema({
    name: String,
    price: Number,
    image: String,
    qty: Number,
    size: String,
    art: String,
    customer_name: String,
    address: String,
    contact_no: Number,
    date: {
        type: Date,
        default: Date.now
    }
})
const order = mongoose.model('order', orderSchema);

app.get('/wishlist', async (req, res) => {
    try {
        const items = await wishlist.find({});
        res.json(items);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

app.post('/wishlist', async (req, res) => {
    const { name, price, image, size, art } = req.body;
    const newItem = new wishlist({ name, price, image, size, art });
    try {
        await newItem.save();
        res.status(201).json(newItem);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

app.delete('/wishlist/:id', async (req, res) => {
    const itemId = req.params.id;
    try {
        await wishlist.findByIdAndDelete(itemId);
        res.status(200).send('Item removed');
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

app.post('/order', async (req, res) => {
    const { name, price, image, size, art, qty, customer_name, address, contact_no, date } = req.body;
    const newOrder = new order({ name, price, image, size, art, qty, customer_name, address, contact_no, date });
    try {
        await newOrder.save();
        res.status(201).json({ message: "Order saved", order: newOrder });
    } catch (err) {
        res.status(500).send('Server Error');
    }
})
app.get('/order', async (req, res) => {
    try {
        const orders = await order.find().select('-customer_name -address -contact_no');
        res.json(orders);
    } catch (err) {
        res.status(500).send('Server Error');
    }
})
app.put('/order/:id',async(req,res)=>{
    const orderId = req.params.id;
    const {address, contact_no} = req.body;
    try{
        const updateOrder = await order.findByIdAndUpdate(orderId,{address,contact_no},{new: true});
        if(!updateOrder) return res.status(404).json({message:"Order not found"});
        res.json({message:"Order updated successfully",order:updateOrder});
    }
    catch(err){
        res.status(500).send('Server Error');
    }
})
app.delete('/order/:id', async (req, res) => {
    const orderId = req.params.id;
    try {
        const deleted = await order.findByIdAndDelete(orderId);
        if (!deleted) return res.status(404).json({ message: "Order not found" });
        res.json({ message: "Order cancelled successfully" });
    }
    catch (err) {
        res.status(500).send('Server Error');
    }
})
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});