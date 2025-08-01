const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

// Middleware to parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true }));

//Serve html form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'form.html'));
});

//Mongoose connection
mongoose.connect(
    'mongodb+srv://karunyadarsi12:praveena22@cluster0.dd75lrq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
    {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }
)
.then(() => console.log("Connected to MongoDB Atlas"))    
.catch((err) => console.error("MongoDB Atlas Connection Error:", err));
// Define a schema and model for the form data
const StudentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model('Student', StudentSchema);

// Handle form submission
app.post('/submit', async(req, res) => {
    const { name, age, course } = req.body;
    try {
        await Student.create({name, age, course})
        res.send("Student data saved successfully!");
    } catch (error) {
        console.error("Error saving student data:", error); // This will show the real error in your terminal
        res.status(500).send("Failed to save student data..");
    }
});

// Start the server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});