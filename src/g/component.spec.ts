import { ColumnApi, ColumnHeaderParams, CustomColumnHeader } from './component';

describe('CustomColumnHeader', () => {
    let component: CustomColumnHeader;

    const mockApi = (isExpanded: boolean): ColumnApi =>
        <ColumnApi>{
            isExpandable: jest.fn(),
            isExpanded: jest.fn(() => isExpanded),
            setExpanded: jest.fn()
        };

    const mockParams = (headerName: string, api?: ColumnApi): ColumnHeaderParams =>
        <ColumnHeaderParams>{ headerName, api };

    beforeEach(() => {
        component = new CustomColumnHeader();
    });

    it('should set headerName on init', () => {
        const params = mockParams('display name');

        component.init(params);

        expect(component.displayName).toEqual(params.headerName);
    });

    it('should return undefined if headerName has not been set', () => {
        expect(component.displayName).toBeUndefined();
    });

    it('should have expanded as true when isExpanded set to true', () => {
        const api = mockApi(true);
        const params = mockParams('name', api);

        component.init(params);

        expect(component.isExpanded).toEqual(true);
    });

    it('should have expanded as true when isExpanded set to true', () => {
        component.init(mockParams('name', mockApi(false)));

        expect(component.isExpanded).toEqual(false);
    });

    it('should have expanded as false if params are not initialised', () => {
        expect(component.isExpanded).toEqual(false);
    });

    it('should set expanded to false after toggle if expanded', () => {
        const api = mockApi(true);
        component.init(mockParams('name', api));

        component.toggle();

        expect(api.setExpanded).toBeCalledWith(false);
    });

    it('should set expanded to true after toggle if not expanded', () => {
        const api = mockApi(false);
        component.init(mockParams('name', api));

        component.toggle();

        expect(api.setExpanded).toBeCalledWith(true);
    });

    it('should not throw if toggled when not initialised', () => {
        expect(() => component.toggle()).not.toThrow();
    });
});
