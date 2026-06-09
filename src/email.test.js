import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { extractEmails, isValidEmail, getValidEmails, getUniqueValidEmails } from './email.js';

describe('extractEmails', () => {
    it('returns email strings from a user array', () => {
        const users = [
            { name: 'Alice', email: 'alice@example.com' },
            { name: 'Bob', email: 'bob@example.com' },
        ];
        assert.deepEqual(extractEmails(users), ['alice@example.com', 'bob@example.com']);
    });

    it('returns an empty array when input is not an array', () => {
        assert.deepEqual(extractEmails(null), []);
        assert.deepEqual(extractEmails('not-an-array'), []);
    });
});

describe('isValidEmail', () => {
    it('returns true for valid email strings', () => {
        assert.equal(isValidEmail('alice@example.com'), true);
        assert.equal(isValidEmail('user.name+tag@mail.co.kr'), true);
    });

    it('returns false for invalid email strings', () => {
        assert.equal(isValidEmail('invalid-email'), false);
        assert.equal(isValidEmail('missing@domain'), false);
        assert.equal(isValidEmail('bad..dots@example.com'), false);
        assert.equal(isValidEmail('@example.com'), false);
    });

    it('returns false for non-string input', () => {
        assert.equal(isValidEmail(null), false);
        assert.equal(isValidEmail(123), false);
    });

    it('trims whitespace before validating', () => {
        assert.equal(isValidEmail('  alice@example.com  '), true);
    });
});

describe('getValidEmails', () => {
    it('returns only valid emails from a user array', () => {
        const users = [
            { name: 'Alice', email: 'alice@example.com' },
            { name: 'Bob', email: 'invalid-email' },
            { name: 'Carol', email: 'carol@test.org' },
        ];
        assert.deepEqual(getValidEmails(users), ['alice@example.com', 'carol@test.org']);
    });

    it('returns an empty array when input is not an array', () => {
        assert.deepEqual(getValidEmails(undefined), []);
    });
});

describe('getUniqueValidEmails', () => {
    it('returns unique valid emails only', () => {
        const users = [
            { name: 'Alice', email: 'alice@example.com' },
            { name: 'Bob', email: 'alice@example.com' },
            { name: 'Carol', email: 'invalid-email' },
            { name: 'Dave', email: 'dave@test.org' },
        ];
        assert.deepEqual(getUniqueValidEmails(users), ['alice@example.com', 'dave@test.org']);
    });

    it('returns an empty array when input is not an array', () => {
        assert.deepEqual(getUniqueValidEmails(null), []);
    });
});
