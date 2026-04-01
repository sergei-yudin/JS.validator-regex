import Validator from '../src/Validator.js';

const validator = new Validator();

test('валидное имя', () => {
    expect(validator.validateUsername('User_123Test')).toBe(true);
});

test('содержит запрещенные символы', () => {
    expect(validator.validateUsername('User@123')).toBe(false);
});

test('начинается с цифры', () => {
    expect(validator.validateUsername('1User')).toBe(false);
});

test('заканчивается цифрой', () => {
    expect(validator.validateUsername('User1')).toBe(false);
});

test('начинается с -', () => {
    expect(validator.validateUsername('-User')).toBe(false);
});

test('заканчивается на _', () => {
    expect(validator.validateUsername('User_')).toBe(false);
});

test('больше 3 цифр подряд', () => {
    expect(validator.validateUsername('User1234Test')).toBe(false);
});

test('ровно 3 цифры подряд допустимо', () => {
    expect(validator.validateUsername('User123Test')).toBe(true);
});

test('не строка', () => {
    expect(validator.validateUsername(12345)).toBe(false);
});