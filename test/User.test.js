import { expect } from "chai";
import User from "../User.js";

describe('User', () => {
    it('should validate email correctly', () => {
        const user = new User('John Doe', 'john@example.com');
        expect(user.isValidEmail()).to.be.true;
    });

    it('should invalidate incorrect email', () => {
        const user = new User('John Doe', 'johnexample.com');
        expect(user.isValidEmail()).to.be.false;
    }); 
});

