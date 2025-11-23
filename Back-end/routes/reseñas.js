'use strict';

let express = require('express');
let reseñasControllers = require('../controllers/reseñas');
let auth = require('../helpers/auth');
let router = express.Router();

router.get('/api/listar', auth.validateToken, reseñasControllers.listarReseñas);
router.post('/api/crear', auth.validateToken, reseñasControllers.crearReseña);
router.post('/api/modificar', auth.validateToken, reseñasControllers.modificarReseña);
router.post('/api/eliminar', auth.validateToken, reseñasControllers.eliminarReseña);

module.exports = router;