const authRepository = require('./auth-repository');
const {passwordMatched} = require
    ('../../../utils/password');
  
    function generateToken(email){
      const secretKey = 'RANDOM_STRING';
      const payload= {
        email,
        Timestamp,date.now(),

      };
      return JsonWebTokenError.sign(payload, secretkey,{
        expiresIn: '1d',
      } );
    }

    async function checkLogin(email, password){
      const user = await authRepository.getUserByEmail(email);

      const userPass = user? user.password : '<RANDOM>';
      const loginPassed = await passwordMatched(password, userPass);
    }
    if (user && loginPassed){
      return {
        email: user.email,
        token: generateToken(email)
      };
    }
    