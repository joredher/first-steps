import {fireEvent, render, screen} from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { ItemCounter } from './ItemCounter';

describe('ItemCounter', () => {

    test('should render with default values', () => {

        const name = 'Example 1';

        render(<ItemCounter name={name} />)

        screen.debug();

        expect(screen.getByText('Example 1')).toBeDefined();
        expect(screen.getByText('Example 1')).not.toBeNull();
    })

    test('should render with custom quantity', () => {

        const name = 'Example 1';
        const quantity = 5;

        render(<ItemCounter name={name} quantity={quantity} />)

        screen.debug();

        expect(screen.getByText('5')).toBeDefined();
    })

    test('should increment the quantity when +1 button is clicked', () => {

        const name = 'Example 1';

        render(<ItemCounter name={name} quantity={1} />)

        const [ buttonAdd ] = screen.getAllByRole('button');

        fireEvent.click(buttonAdd);

        // How Could I get the value of the input field? I want to check if the value is 2 after clicking the button

        expect(screen.getByText('2')).toBeDefined();
        // const incrementButton = screen.getByText('+1');

        // await incrementButton.click();

        // expect(screen.getByText('2')).toBeDefined();
    })

    test('should decrement the quantity when -1 button is clicked', () => {

        const name = 'Example 1';
        const quantity = 5;

        render(<ItemCounter name={name} quantity={quantity} />)

        const [ , buttonSubtract ] = screen.getAllByRole('button');

        fireEvent.click(buttonSubtract);

        console.log('Button clicked', buttonSubtract.innerHTML);

        expect(screen.getAllByText(quantity - 1)).toBeDefined();
    })

    test('should not decrement the quantity below 1', () => {

        const name = 'Example 1';

        render(<ItemCounter name={name} quantity={1} />)

        const [ , buttonSubtract ] = screen.getAllByRole('button');

        fireEvent.click(buttonSubtract);

        expect(screen.getByText('1')).toBeDefined();
    })

    test('should change the color of the quantity to red when it is 1', () => {

        const name = 'Example 1';
        const quantity = 2;

        render(<ItemCounter name={name} quantity={quantity} />)

        const quantityElement = screen.getByText(name);

        console.log('Color element', quantityElement.style.color);

        expect(quantityElement.style.color).toBe('black');

    })

})