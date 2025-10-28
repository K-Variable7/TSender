// calculateTotal.test.ts
import { describe, it, expect } from 'vitest'
import { calculateTotal } from './calculateTotal' // Update the import path as necessary

describe('calculateTotal', () => {
    it('should handle basic cases', () => {
        expect(calculateTotal('100\n200')).toBe(300);
        expect(calculateTotal('100,200')).toBe(300);
        expect(calculateTotal('500')).toBe(500);
    });

    it('should handle mixed delimiters', () => {
        expect(calculateTotal('100,200\n300')).toBe(600);
        expect(calculateTotal('1.5\n2.5,3.5')).toBe(7.5);
        expect(calculateTotal('200,,300\n\n400')).toBe(900);
    });

    it('should handle empty input', () => {
        expect(calculateTotal('')).toBe(0);
        expect(calculateTotal(',\n,  ')).toBe(0);
    });

    it('should ignore non-numeric values', () => {
        expect(calculateTotal('100,abc,200')).toBe(300);
        expect(calculateTotal('50\nxyz\n150')).toBe(200);
        expect(calculateTotal('invalid,100,200')).toBe(300);
    });

    it('should handle newlines as separators', () => {
        expect(calculateTotal("1\n2\n3")).toBe(6);
    });

    it('should handle mixed numeric and non-numeric values', () => {
        expect(calculateTotal("10,20\nfoo,30\nbar")).toBe(60);
        expect(calculateTotal("5\nbaz\n15,qux")).toBe(20);
    });

    it('should handle decimal numbers', () => {
        expect(calculateTotal("1.5,2.5,3.5")).toBe(7.5);
        expect(calculateTotal("1.1\n2.2\n3.3")).toBe(6.6);
        // expect(calculateTotal("0.1,0.2,0.3")).toBe(0.6);
    });
});