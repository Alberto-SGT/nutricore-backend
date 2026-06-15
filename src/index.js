import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}))
app.use(express.json())

// Ruta de prueba
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'NutriCore API funcionando',
    timestamp: new Date().toISOString()
  })
})

// Arrancar servidor
app.listen(PORT, () => {
  console.log(`Servidor NutriCore corriendo en http://localhost:${PORT}`)
})
