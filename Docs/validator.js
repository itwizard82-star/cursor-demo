// RFC 5322 실용 구문 (regular-expressions.info 권장안)
// - quoted local part, IP literal, bracket notation 제외
// - SMTP 길이 제한(254자) 및 local/domain 파트 길이 제한 포함
export const RFC5322_EMAIL_PATTERN = new RegExp(
    '^(?=[a-z0-9@.!#$%&\'*+/=?^_`{|}~-]{6,254}$)' +
    '(?=[a-z0-9.!#$%&\'*+/=?^_`{|}~-]{1,64}@)' +
    '[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*' +
    '@' +
    '(?:(?=[a-z0-9-]{1,63}\\.)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+' +
    '(?=[a-z0-9-]{1,63}$)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$',
    'i'
);

/**
 * RFC 5322 실용 구문 기준으로 이메일 형식을 검증한다.
 * @param {unknown} value 검증할 값
 * @returns {boolean} 유효한 이메일이면 true
 */
export function isEmail(value) {
    if (typeof value !== 'string') {
        return false;
    }
    const email = value.trim();
    if (email.length === 0 || email.length > 254) {
        return false;
    }
    return RFC5322_EMAIL_PATTERN.test(email);
}

/**
 * 배열에서 검증 함수를 통과한 항목만 반환한다.
 * @param {unknown} items 필터링할 배열
 * @param {(item: unknown) => boolean} validatorFn 검증 함수
 * @returns {unknown[]} 유효한 항목 배열
 */
export function filterValid(items, validatorFn) {
    if (!Array.isArray(items)) {
        return [];
    }
    return items.filter(validatorFn);
}
