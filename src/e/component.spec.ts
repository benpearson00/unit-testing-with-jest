import { Engine } from './component';

jest.spyOn(console, 'log').mockImplementation(() => null);

describe('Engine', () => {
    let component: Engine;

    beforeEach(() => {
        component = new Engine();
    });

    it('should start the engine', () => {
        component.start();
        expect(component.status).toEqual('started');
    });

    it('should stop the engine', () => {
        component.start();
        component.stop();

        expect(component.status).toEqual('stopped');
    });
});
