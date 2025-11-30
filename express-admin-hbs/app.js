const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const { sessionMiddleware } = require('./middlewares/session');
const { baseUrlMiddleware } = require("./middlewares/base_url");

require('dotenv').config();
require('./helpers/hbsHelpers');

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));
app.use(sessionMiddleware);
app.use(baseUrlMiddleware);

app.use('/', require('./routes/index'));
app.use('/admin', require('./routes/admin_dashboard'));
app.use('/admin/media', require('./routes/media'));
app.use('/admin/items', require('./routes/items'));
app.use('/admin/sliders', require('./routes/sliders'));

app.use('/users', require('./routes/users'));
app.use('/api-list', require('./routes/api_list'));

app.use('/api/items', require('./routes_api/items'));
app.use('/api/sliders', require('./routes_api/sliders'));

module.exports = app;