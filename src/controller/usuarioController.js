const listarUsuarios = (req, res) => {
    res.json([
        {id: 1, nome: 'Nivaldo', email: 'nivaldo@gmail.com'},
        {id: 2, nome: 'Gabriel', email: 'gabriel@gmail.com'}
    ])
}

const cadastrarUsuario = (req, res) => {
    res.status(201).json({
        mensagem: 'Usuario cadastrado com sucesso!'
    })
}

module.exports = {
    listarUsuarios,
    cadastrarUsuario
}