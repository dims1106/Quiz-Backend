const { Users } = require('../../../models');

async function getUserByEmail(email){
  return Users.findOne({ where: { email } });
}

module.exports =
{ getUserByEmail };
