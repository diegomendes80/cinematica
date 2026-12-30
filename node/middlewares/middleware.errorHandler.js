

export const errorHandler = (err, req, res, next) => {
  console.log(err.stack)

  const status = err.status || 500;

  res.status(status).json({
    error: status == 404 ? `A url ${req.originalUrl} não existe na aplicação` : "Erro interno do servidor"
  });
}

