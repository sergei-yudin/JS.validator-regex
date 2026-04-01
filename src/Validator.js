export default class Validator {
    validateUsername(username) {
        if (typeof username !== 'string') {
            return false;
        }

        // Только допустимые символы
        if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
            return false;
        }

        // Не начинаться и не заканчиваться цифрой, _ или -
        if (/^[0-9_-]|[0-9_-]$/.test(username)) {
            return false;
        }

        // Не более 3 цифр подряд
        if (/\d{4,}/.test(username)) {
            return false;
        }

        return true;
    }
}