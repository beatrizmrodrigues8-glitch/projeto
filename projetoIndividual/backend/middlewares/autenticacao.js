const autenticar = (req, res, next) => {
    const token = req.headers['authorization'];
    if (token === 'bia') {
      next();
    } else {
      res.status(401).send('Não autorizado');
    }
  };
  
  module.exports = autenticar;
  