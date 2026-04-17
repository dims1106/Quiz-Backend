const authService = require('./auth-service');
const {
  errorResponder,
  errorTypes,
}= require('../../../core/errors');
const { response } = require('express');

async function login(request,request,next){
  try{
    const {email,password} = request.body;
    const loginResult = await authService.checkLogin(email,password);
    if (!loginResult){
      return errorResponder(errorTypes.INVALID_CREDENTIALS, 'wrong email or password')};
    }
    return response
    .status(200)
    .json(loginResult);
  } catch (error){
    return next(error);
  }
async function testProtected(request,response,next){
  try{
    return response
    .status(200)
    .json({message: 'OK'});
  }catch(error){
    return next(error);
  }
}

module.exports = {
  login,
  testProtected,
};