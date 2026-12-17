'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  AccountingSystem,
  formatBalance,
  parseAmount,
} = require('./index');

test('initial balance is 1000.00', () => {
  const system = new AccountingSystem();
  assert.equal(formatBalance(system.readBalance()), '1000.00');
});

test('credit adds to the balance', () => {
  const system = new AccountingSystem();
  const result = system.credit('250.50');
  assert.equal(result.success, true);
  assert.equal(result.message, 'Amount credited. New balance: 1250.50');
  assert.equal(formatBalance(result.balanceCents), '1250.50');
});

test('debit subtracts when funds are sufficient', () => {
  const system = new AccountingSystem();
  const result = system.debit('400.25');
  assert.equal(result.success, true);
  assert.equal(result.message, 'Amount debited. New balance: 599.75');
  assert.equal(formatBalance(result.balanceCents), '599.75');
});

test('debit at the full balance produces zero', () => {
  const system = new AccountingSystem();
  assert.equal(system.debit('1000.00').balanceCents, 0);
});

test('insufficient debit is rejected without changing the balance', () => {
  const system = new AccountingSystem();
  const result = system.debit('1000.01');
  assert.equal(result.success, false);
  assert.equal(result.message, 'Insufficient funds for this debit.');
  assert.equal(formatBalance(system.readBalance()), '1000.00');
});

test('credit preserves an existing balance', () => {
  const system = new AccountingSystem(40000);
  const result = system.credit('125.50');
  assert.equal(formatBalance(result.balanceCents), '525.50');
});

test('negative credit is rejected', () => {
  const system = new AccountingSystem();
  assert.equal(system.credit('-25.00').success, false);
  assert.equal(formatBalance(system.readBalance()), '1000.00');
});

test('negative debit is rejected', () => {
  const system = new AccountingSystem();
  assert.equal(system.debit('-25.00').success, false);
  assert.equal(formatBalance(system.readBalance()), '1000.00');
});

test('nonnumeric amount is rejected', () => {
  const system = new AccountingSystem();
  assert.equal(system.credit('abc').success, false);
  assert.equal(system.debit('abc').success, false);
});

test('operations preserve cents', () => {
  const system = new AccountingSystem();
  system.credit('10.10');
  system.debit('0.15');
  assert.equal(formatBalance(system.readBalance()), '1009.95');
});

test('amount parser accepts valid cents and rejects extra precision', () => {
  assert.equal(parseAmount('12.34'), 1234);
  assert.equal(parseAmount('12'), 1200);
  assert.equal(parseAmount('12.345'), null);
  assert.equal(parseAmount(''), null);
});
