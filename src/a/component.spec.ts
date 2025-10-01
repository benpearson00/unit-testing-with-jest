import { Calculator } from './component';

describe('Calculator', () => {
    let component: Calculator;

    beforeEach(() => {
        component = new Calculator();
    });

    it('should add two numbers together', () => {
        expect(component.add(1, 2)).toEqual(3);
    });

    it('should subtract two numbers', () => {
        expect(component.subtract(7, 3)).toEqual(4);
    });

    it('should sum a list of numbers correctly', () => {
        expect(component.sum([1, 2, 3, 4, 5])).toEqual(15);
    });
});
