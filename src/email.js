import { isEmail, filterValid } from '../Docs/validator.js';

/**
 * 사용자 배열에서 이메일 문자열만 추출한다.
 * @param {unknown} users 사용자 객체 배열
 * @returns {unknown[]} 이메일 문자열 배열
 */
export function extractEmails(users) {
    if (!Array.isArray(users)) {
        return [];
    }
    return users.map(user => user.email);
}

/**
 * 이메일 문자열의 형식이 유효한지 검증한다.
 * @param {unknown} email 검증할 이메일
 * @returns {boolean} 유효하면 true
 */
export function isValidEmail(email) {
    return isEmail(email);
}

/**
 * 사용자 배열에서 유효한 이메일만 추출한다.
 * @param {unknown} users 사용자 객체 배열
 * @returns {unknown[]} 유효한 이메일 문자열 배열
 */
export function getValidEmails(users) {
    const emails = extractEmails(users);
    return filterValid(emails, isEmail);
}

/**
 * 사용자 배열에서 유효한 이메일만 추출하고 중복을 제거한다.
 * @param {unknown} users 사용자 객체 배열
 * @returns {string[]} 중복이 제거된 유효 이메일 배열
 */
export function getUniqueValidEmails(users) {
    const validEmails = getValidEmails(users);
    return [...new Set(validEmails)];
}
