import { expect, test, describe } from 'vitest';
import { add, subtract, multiply, divide } from './math.helper';

describe('add', () => {
    test('should add two positive numbers', () => {
  
        const a = 5;
        const b = 10;

        const result = add(a, b);

        expect(result).toBe(15);
    });
    test('should add a positive and a negative number', () => {
        const a = 5;
        const b = -3;

        const result = add(a, b);
        expect(result).toBe(2);

    })
})

describe('subtract', () => {
    test('should subtract two positive numbers', () => {
  
        const a = 10;
        const b = 5;

        const result = subtract(a, b);

        expect(result).toBe(5);
    });
    test('should subtract a positive and a negative number', () => {
        const a = 5;
        const b = -3;

        const result = subtract(a, b);
        expect(result).toBe(8);

    })
})

describe('multiply', () => {
    test('should multiply two positive numbers', () => {
  
        const a = 105;
        const b = 5;

        const result = multiply(a, b);

        expect(result).toBe(525);
    });
    test('should multiply a positive and a negative number', () => {
        const a = 5;
        const b = -3;

        const result = multiply(a, b);
        expect(result).toBe(-15);

    })
})

describe('divide', () => {
    test('should divide two positive numbers', () => {
  
        const a = 105;
        const b = 5;

        const result = divide(a, b);

        expect(result).toBe(a / b);
    });
})