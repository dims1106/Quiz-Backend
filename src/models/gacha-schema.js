module.exports = (mongoose) => {
  const Schema = mongoose.Schema;

  const gachaSchema = new Schema({
    user_id: {
      type: String,
      required: true,
    },
    user_name: {
      type: String,
      required: true,
    },
    prize_name: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  });

  return mongoose.model('Gacha', gachaSchema);
};