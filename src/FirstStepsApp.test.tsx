import {fireEvent, render, screen} from '@testing-library/react';
import { describe, test, expect, vi, afterEach } from 'vitest';
import { FirstStepsApp } from './FirstStepsApp';

const mockItemCounter = vi.fn((_props: unknown) =>
    <div data-testid="mocked-item-counter">Mocked ItemCounter</div>
);

vi.mock('./shopping-cart/ItemCounter', () => ({
    ItemCounter: (props: unknown) => mockItemCounter(props)
})
);

// vi.mock('./shopping-cart/ItemCounter', () => ({
//     ItemCounter: (props: unknown) => <div data-testid="mocked-item-counter" name={props?.name}>Mocked ItemCounter</div>,
//     default: (props: unknown) => <div data-testid="mocked-item-counter" name={props?.name}>Mocked ItemCounter</div>,
// }));


describe('FirstStepsApp', () => {

    afterEach(() => {
        vi.clearAllMocks();
    });

    test('should match snapshot', () => {
        const { container } = render(<FirstStepsApp />);
        // console.log(container.innerHTML);
        expect(container).toMatchSnapshot();

        screen.debug();
        
    });

    test('Should render the correct number of ItemCounter components', () => {
        render(<FirstStepsApp />);

        const itemCounters = screen.getAllByTestId('mocked-item-counter');

        expect(itemCounters.length).toBe(4);
        
        // screen.debug();
    });

    test('Should render ItemCounter with correct props', () => {
        render(<FirstStepsApp />);


        expect(mockItemCounter).toHaveBeenCalledTimes(4);
    });

});