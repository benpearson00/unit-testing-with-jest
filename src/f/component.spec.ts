import { Car, CarColor, Shop } from './component';

describe('Shop', () => {
    let component: Shop;

    const mockCar = (color: CarColor) => <Car>{ color, make: 'Kia' };

    beforeEach(() => {
        component = new Shop();
    });

    it('should add an order to the orders list', () => {
        const car = mockCar('yellow');

        component.newOrder(car, 100);

        expect(component.orders).toEqual([expect.objectContaining({ car })]);
    });
});
