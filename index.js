require('dotenv').config();
const express = require("express");
const path = require("path");
const helmet = require("helmet"); 
const app = express();

app.use(
    helmet.contentSecurityPolicy({
        directives: {
            ...helmet.contentSecurityPolicy.getDefaultDirectives(),
            "default-src": ["'self'"], 
            "style-src": ["'self'", "'unsafe-inline'"], 
            "script-src": ["'self'", "'unsafe-inline'"],
        },
    })
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

const vehiculoRouter = require('./src/routes/vehiculo30.router.js');

app.use('/', vehiculoRouter);

app.get('/', (req, res) => {
    res.redirect('/vehiculos');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));