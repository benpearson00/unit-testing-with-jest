import { AccountService, User, UserPortal } from './component';

describe('AccountService', () => {
    let service: AccountService;

    beforeEach(() => {
        service = new AccountService();
    });

    it('should set user as undefined if not logged in', () => {
        expect(service.user).toBeUndefined();
    });

    it('should set user on login', () => {
        service.doLogin('mock-id');
        expect(service.user).toEqual(expect.objectContaining({ id: 'mock-id' }));
    });

    it('should reset user to undefined on logout', () => {
        service.doLogin('mock-id');
        service.doLogout();
        expect(service.user).toBeUndefined();
    });

    it('should not throw if user is undefined when logout is called', () => {
        expect(() => service.doLogout()).not.toThrow();
    });
});

describe('UserPortal', () => {
    let component: UserPortal;
    let accountService: Partial<AccountService>;
    let user: Partial<User>;

    beforeEach(() => {
        user = {};
        accountService = {
            doLogin: jest.fn(),
            doLogout: jest.fn(),
            get user() {
                return user as User;
            }
        };
        component = new UserPortal(<AccountService>accountService);
    });

    it('should set the user as undefined when not logged in', () => {
        expect(component.user).toEqual({});
    });

    it('should get the user from the account service', () => {
        user = { id: 'mock-id', name: 'mock-name' };
        expect(accountService.user).toEqual(user);
    });

    it('should call the account service on logging in', () => {
        component.login();
        expect(accountService.doLogin).toBeCalled();
    });

    it('should call the account service on logging out', () => {
        component.logout();
        expect(accountService.doLogout).toBeCalled();
    });
});
