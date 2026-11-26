const express = require('express')

const app = express()

const usuarioController = require('./src/controller/usuarioController.js')

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Servidor Node.js funcionando!')
})

app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000')
})

app.get('/usuarios', usuarioController.listarUsuarios)

app.post('/usuarios', usuarioController.cadastrarUsuario)

app.get('/usuarios', (req, res) => {
    res.send('Listando usuarios')
})

app.post('/usuarios', (req, res) => {
    res.send('cadastrando usuario')
})

app.put('/usuarios/:id', (req, res) => {
    res.send('Atualizando usuarios')
})
app.delete('/usuario/:id', (req, res) => {
    res.send('Excluindo usuario')
})
