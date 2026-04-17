const { Gacha } = require('../../../models'); // Asumsi model sudah didefinisikan

async function countUserGachaToday(userId) {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  return Gacha.countDocuments({
    user_id: userId,
    timestamp: { $gte: startOfDay, $lte: endOfDay }
  });
}

async function countPrizeWinners(prizeName) {
  return Gacha.countDocuments({ prize_name: prizeName });
}

async function createGachaLog(data) {
  return Gacha.create(data);
}

async function getUserHistory(userId) {
  return Gacha.find({ user_id: userId }).sort({ timestamp: -1 });
}

async function getAllWinners() {
  return Gacha.find({ prize_name: { $ne: 'Zonk' } });
}

module.exports = {
  countUserGachaToday,
  countPrizeWinners,
  createGachaLog,
  getUserHistory,
  getAllWinners,
};