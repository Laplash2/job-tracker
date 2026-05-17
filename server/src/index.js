const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth')
const applicationRoutes = require('./routes/applications')

const app = express()

app.use(cors({ origin: 'http://localhost:5173' })) // Vue's default port
app.use(express.json()) // lets Express read JSON from requests

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/applications', applicationRoutes)

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})