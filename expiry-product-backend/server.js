const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')

const app = express()
const PORT = 3000

app.use(cors())
app.use(bodyParser.json())

// Mahsulotlar saqlanadigan oddiy array
let products = []

// CRUD Routes

// 1️⃣ CREATE - mahsulot qo'shish
app.post('/products', (req, res) => {
	const { name, expiryDate } = req.body
	if (!name || !expiryDate) {
		return res.status(400).json({ error: 'Name va expiryDate kerak' })
	}
	const newProduct = { id: Date.now(), name, expiryDate }
	products.push(newProduct)
	res.status(201).json(newProduct)
})

// 2️⃣ READ - barcha mahsulotlarni olish
app.get('/products', (req, res) => {
	res.json(products)
})

// 3️⃣ READ - bitta mahsulotni olish
app.get('/products/:id', (req, res) => {
	const product = products.find(p => p.id == req.params.id)
	if (!product) return res.status(404).json({ error: 'Mahsulot topilmadi' })
	res.json(product)
})

// 4️⃣ UPDATE - mahsulotni tahrirlash
app.put('/products/:id', (req, res) => {
	const product = products.find(p => p.id == req.params.id)
	if (!product) return res.status(404).json({ error: 'Mahsulot topilmadi' })

	const { name, expiryDate } = req.body
	if (name) product.name = name
	if (expiryDate) product.expiryDate = expiryDate

	res.json(product)
})

// 5️⃣ DELETE - mahsulotni o'chirish
app.delete('/products/:id', (req, res) => {
	const index = products.findIndex(p => p.id == req.params.id)
	if (index === -1) return res.status(404).json({ error: 'Mahsulot topilmadi' })

	const deletedProduct = products.splice(index, 1)
	res.json(deletedProduct[0])
})

// Serverni ishga tushurish
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`)
})
