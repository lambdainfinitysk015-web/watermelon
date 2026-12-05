import { describe, it, expect } from 'vitest';
import { App } from './app';

describe('Calculator functions', () => {
  const app = new App();

  it('should add two numbers', () => {
    expect(app.sumOfNumbers(10, 20)).toBe(30);
  });

  it('should subtract two numbers', () => {
    expect(app.subOfNumbers(20, 10)).toBe(10);
  });

  it('should multiply two numbers', () => {
    expect(app.mulOfNumbers(10, 20)).toBe(200);
  });

});