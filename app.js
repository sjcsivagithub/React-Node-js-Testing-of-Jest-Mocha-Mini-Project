import express from 'express';
import bodyParser from 'body-parser';
import User from './User.js';

const app = express();
app.use(bodyParser.json());
app.post('/register', (req, res) => {
    const { name, email } = req.body;
    const user = new User(name, email);

    if (!user.isValidEmail()) {
        res.status(400).send('Invalid email address');
    } else {
        res.status(200).send('User registered successfully');
    }
});

export default app;