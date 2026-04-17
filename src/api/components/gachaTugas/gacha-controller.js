const gachaService = require('./gacha-service');
const gachaRepository = require('./gacha-repository');

async function pullGacha(req, res, next) {
  try {
    const { userId, userName } = req.body;
    const result = await gachaService.playGacha(userId, userName);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function getHistory(req, res) {
  const { userId } = req.params;
  const history = await gachaRepository.getUserHistory(userId);
  return res.status(200).json(history);
}

async function getQuota(req, res) {
  const status = await gachaService.getRemainingQuota();
  return res.status(200).json(status);
}

async function getWinnersList(req, res) {
  const winners = await gachaRepository.getAllWinners();
  const anonymized = winners.map(w => ({
    name: gachaService.maskName(w.user_name),
    prize: w.prize_name
  }));
  return res.status(200).json(anonymized);
}

module.exports = {
  pullGacha,
  getHistory,
  getQuota,
  getWinnersList,
};