const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'web_03mc'
})

app.get('/itens', (req, res) => {
    db.query('SELECT * FROM itens_seu_nome', (err, results) => {
        if (err) return res.status(500).send(err)
        res.json(results)
    })
})

app.post('/itens', (req, res) => {
    const { nome, categoria, preco } = req.body
    db.query('INSERT INTO itens_seu_nome (nome, categoria, preco) VALUES (?, ?, ?)', [nome, categoria, preco], (err, result) => {
        if (err) return res.status(500).send(err)
        res.status(201).json({ id: result.insertId, ...req.body })
    })
})

app.delete('/itens/:id', (req, res) => {
    const { id } = req.params
    db.query('DELETE FROM itens_seu_nome WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).send(err)
        res.send('Item deletado com sucesso')
    })
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})