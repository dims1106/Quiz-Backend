const express = require('express');
const gachaController = require('./gacha-controller');
const router = express.Router();

module.exports = (app) => {
  app.use('/gacha', router);

  router.post('/', gachaController.pullGacha);

  router.get('/history/:userId', gachaController.getHistory);
  router.get('/quota-status', gachaController.getQuota);
  router.get('/winners', gachaController.getWinnersList);
};