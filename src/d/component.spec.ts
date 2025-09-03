import { Component, User } from './component';

describe('Component', () => {
    let component: Component;
    beforeEach(() => {
        component = new Component();
    });

    const mockUser = (age: number): User => <User>{ age };

    it('should return age as undefined if no user', () => {
        component.setUser(undefined);
        expect(component.age).toBeUndefined();
    });

    it('should correctly identify the user age', () => {
        const user = mockUser(50);
        component.setUser(user);

        expect(component.age).toEqual(user.age);
    });

    it('should increment the age of the user', () => {
        const user = mockUser(40);
        component.setUser(user);
        component.incrementAge();
        expect(component.age).toEqual(41);
    });

    it('should throw on increment age if user is undefined', () => {
        expect(() => {
            component.setUser(void 0);
            component.incrementAge();
        }).toThrow();
    });

    it('should decrement the age of the user', () => {
        const user = mockUser(40);
        component.setUser(user);

        component.decrementAge();
        expect(component.age).toEqual(39);
    });

    it('should throw on decrement age if user is undefined', () => {
        expect(() => {
            component.setUser(void 0);
            component.decrementAge();
        }).toThrow();
    });

    it('should return age', () => {
        const user = mockUser(50);
        component.setUser(user);

        expect(component.age).toEqual(50);
    });
});
