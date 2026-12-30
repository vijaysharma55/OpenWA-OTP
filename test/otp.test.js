import test from 'node:test';
import assert from 'node:assert/strict';
import { generateOtp, saveOtp, verifyOtp } from '../src/otp.js';
test('OTP is scoped to application and single use', () => {
 const otp = generateOtp(6);
 assert.match(otp, /^\d{6}$/);
 saveOtp('a','919000000001',otp);
 assert.equal(verifyOtp('b','919000000001',otp).ok,false);
 assert.equal(verifyOtp('a','919000000001',otp).ok,true);
 assert.equal(verifyOtp('a','919000000001',otp).ok,false);
});
test('attempt limit prevents further guesses', () => {
 saveOtp('a','919000000002','123456');
 assert.equal(verifyOtp('a','919000000002','000000',1).ok,false);
 assert.equal(verifyOtp('a','919000000002','123456',1).status,429);
});
