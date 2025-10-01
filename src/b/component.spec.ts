import { Profile, User } from './component';

describe('Profile', () => {
    let component: Profile;

    beforeEach(() => {
        component = new Profile();
    });

    it('should correctly identify whether the user is an admin', () => {
        component.user = <User>{ isAdmin: true };
        expect(component.isAdmin).toBe(true);
    });

    it('should correctly identify whether the user is not an admin', () => {
        component.user = <User>{ isAdmin: false };
        expect(component.isAdmin).toBe(false);
    });

    it('should not be an admin when the user is undefined', () => {
        component.user = undefined;
        expect(component.isAdmin).toBe(false);
    });
});
