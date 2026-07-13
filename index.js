require('dotenv').config();


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const urlRouter = require('./router/urlsrouter');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/url', urlRouter);


try {
    mongoose.connect(process.env.MONGO_URI )
    console.log('Connected to MongoDB');
} catch (error) {
    console.error('Error connecting to MongoDB:', error);
}
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})
