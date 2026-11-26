const registrarAcesso = (req, res, next) => {
    console.log(`${req.method} ${req.url}`)
}

app.use(registrarAcesso)