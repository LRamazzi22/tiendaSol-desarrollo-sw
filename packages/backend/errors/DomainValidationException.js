export class DomainValidationException extends Error {
    constructor(message) {
        super(message);
        this.name = "DomainValidationException";
    }
}