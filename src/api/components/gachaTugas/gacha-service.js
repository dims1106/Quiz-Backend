const gachaRepository = require('./gacha-repository');

const PRIZES = [
  { name: 'Emas 10 gram', quota: 1, chance: 0.01 },
  { name: 'Smartphone X', quota: 5, chance: 0.05 },
  { name: 'Smartwatch Y', quota: 10, chance: 0.1 },
  { name: 'Voucher Rp100.000', quota: 100, chance: 0.2 },
  { name: 'Pulsa Rp50.000', quota: 500, chance: 0.3 },
];

async function playGacha(userId, userName) {
  // 1. Cek kuota harian user (maksimal 5)
  const todayCount = await gachaRepository.countUserGachaToday(userId);
  if (todayCount >= 5) {
    throw new Error('Kuota gacha harian Anda sudah habis (Maks 5x).');
  }

  let wonPrize = 'Zonk';

  // 2. nentuin hadiahnya berdasarkan peluang dan kuota yang tersedia
  const prizeChecks = await Promise.all(
    PRIZES.map(async (p) => {
      if (Math.random() < p.chance) {
        const currentWinners = await gachaRepository.countPrizeWinners(p.name);
        if (currentWinners < p.quota) {
          return p.name;
        }
      }
      return null;
    })
  );

  wonPrize = prizeChecks.find((prize) => prize !== null) || 'Zonk';

  // 3. buat nyimpen ke Database
  const log = await gachaRepository.createGachaLog({
    user_id: userId,
    user_name: userName,
    prize_name: wonPrize,
    timestamp: new Date(),
  });

  return log;
}

async function getRemainingQuota() {
  const result = await Promise.all(
    PRIZES.map(async (p) => {
      const winners = await gachaRepository.countPrizeWinners(p.name);
      return {
        hadiah: p.name,
        sisa_kuota: p.quota - winners,
      };
    })
  );
  return result;
}

function maskName(name) {
  if (name.length <= 2) return '*';
  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];
}

module.exports = {
  playGacha,
  getRemainingQuota,
  maskName,
};
