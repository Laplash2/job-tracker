const express = require('express')
const { PrismaClient } = require('@prisma/client')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()
const prisma = new PrismaClient()

// All routes below are protected
router.use(authMiddleware)

// GET /api/applications — get all for logged in user
router.get('/', async (req, res) => {
  const applications = await prisma.application.findMany({
    where: { userId: req.user.userId },
    orderBy: { appliedDate: 'desc' }
  })
  res.json(applications)
})

// POST /api/applications — create new
router.post('/', async (req, res) => {
  const { company, role, status, notes } = req.body
  const application = await prisma.application.create({
    data: {
      company,
      role,
      status: status || 'Applied',
      notes,
      userId: req.user.userId
    }
  })
  res.status(201).json(application)
})

// PATCH /api/applications/:id — update status or notes
router.patch('/:id', async (req, res) => {
  const { company, role, status, notes } = req.body
  const application = await prisma.application.update({
    where: { id: parseInt(req.params.id) },
    data: { company, role, status, notes }
  })
  res.json(application)
})

// DELETE /api/applications/:id
router.delete('/:id', async (req, res) => {
  await prisma.application.delete({
    where: { id: parseInt(req.params.id) }
  })
  res.json({ message: 'Deleted successfully' })
})

module.exports = router