import { SimpleBank } from './component';

describe('SimpleBank', () => {
    let component: SimpleBank;

    beforeEach(() => {
        component = new SimpleBank();
    });

    it('should deposit money correctly', () => {
        component.deposit(20);
        expect(component.balance).toEqual(20);
    });

    it('should throw an error if deposit amount is 0', () => {
        expect(() => component.deposit(0)).toThrow();
    });

    it('should throw an error if deposit amount is negative', () => {
        expect(() => component.deposit(-5)).toThrow();
    });

    it('should withdraw money correctly', () => {
        component.withdraw(10);
        expect(component.balance).toEqual(-10);
    });

    it('should throw an error if withdraw amount is 0', () => {
        expect(() => component.withdraw(0)).toThrow();
    });

    it('should throw an error if withdraw amount is negative', () => {
        expect(() => component.withdraw(-5)).toThrow();
    });
});
