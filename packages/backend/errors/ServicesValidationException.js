export class ServicesValidationException extends Error {
    constructor(message) {
        super(message);
        this.name = "ServicesValidationException";
    }
}