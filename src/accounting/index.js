#!/usr/bin/env node

'use strict';

const readline = require('node:readline');

const INITIAL_BALANCE_CENTS = 100000;

function parseAmount(value) {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return null;
  }

  const text = String(value).trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(text)) {
    return null;
  }

  const [whole, fraction = ''] = text.split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(cents) ? cents : null;
}

function formatBalance(cents) {
  const whole = Math.floor(cents / 100);
  const fraction = cents % 100;
  return `${whole}.${String(fraction).padStart(2, '0')}`;
}

class AccountingSystem {
  constructor(initialBalanceCents = INITIAL_BALANCE_CENTS) {
    this.balanceCents = initialBalanceCents;
  }

  readBalance() {
    return this.balanceCents;
  }

  credit(value) {
    const amountCents = parseAmount(value);
    if (amountCents === null || amountCents < 0) {
      return { success: false, message: 'Invalid amount.' };
    }

    if (!Number.isSafeInteger(this.balanceCents + amountCents)) {
      return { success: false, message: 'Invalid amount.' };
    }

    this.balanceCents += amountCents;
    return {
      success: true,
      message: `Amount credited. New balance: ${formatBalance(this.balanceCents)}`,
      balanceCents: this.balanceCents,
    };
  }

  debit(value) {
    const amountCents = parseAmount(value);
    if (amountCents === null || amountCents < 0) {
      return { success: false, message: 'Invalid amount.' };
    }

    if (this.balanceCents < amountCents) {
      return { success: false, message: 'Insufficient funds for this debit.' };
    }

    this.balanceCents -= amountCents;
    return {
      success: true,
      message: `Amount debited. New balance: ${formatBalance(this.balanceCents)}`,
      balanceCents: this.balanceCents,
    };
  }
}

function printMenu() {
  console.log('--------------------------------');
  console.log('Account Management System');
  console.log('1. View Balance');
  console.log('2. Credit Account');
  console.log('3. Debit Account');
  console.log('4. Exit');
  console.log('--------------------------------');
}

async function run() {
  const system = new AccountingSystem();
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

  while (true) {
    printMenu();
    const choice = (await question('Enter your choice (1-4): ')).trim();

    if (choice === '1') {
      console.log(`Current balance: ${formatBalance(system.readBalance())}`);
    } else if (choice === '2') {
      const amount = await question('Enter credit amount: ');
      console.log(system.credit(amount).message);
    } else if (choice === '3') {
      const amount = await question('Enter debit amount: ');
      console.log(system.debit(amount).message);
    } else if (choice === '4') {
      break;
    } else {
      console.log('Invalid choice, please select 1-4.');
    }
  }

  rl.close();
  console.log('Exiting the program. Goodbye!');
}

if (require.main === module) {
  run();
}

module.exports = {
  AccountingSystem,
  formatBalance,
  parseAmount,
};
