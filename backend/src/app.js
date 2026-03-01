const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const config = require('./config');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth');
const hostelRoutes = require('./routes/hostels');
const bookingRoutes = require('./routes/bookings');
const reviewRoutes = require('./routes/reviews');
const foodProviderRoutes = require('./routes/foodProviders');
const complaintRoutes = require('./routes/complaints');
const roomRoutes = require('./routes/rooms');

const app = express();

app.use(helmet());
app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(morgan(config.nodeEnv === 'development' ? 'dev' : 'combined'));
app.use(express.json());

app.get('/api/v1/health', (req, res) => {
  res.json({ status: 'ok', service: 'HostelHero API' });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hostels', hostelRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/food-providers', foodProviderRoutes);
app.use('/api/v1/complaints', complaintRoutes);
app.use('/api/v1/rooms', roomRoutes);

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`HostelHero API running on port ${config.port}`);
});

module.exports = app;
