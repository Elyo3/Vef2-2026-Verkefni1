import assert from 'node:assert';
import { describe, it } from 'node:test';
import { parseQuestions } from './parse.js';
import { parseLine } from './parse.js';

describe('parse', () => {
  describe('parseQuestions', () => {
    it('should test', () => {
      const result = parseQuestions();
      assert.strictEqual(result, 'test');
    });
  });+

  describe('parseLine', () => {
    it('it should parse a legit question string', () => {
    // Arrange
    const input = "4,,3,2,q,a";

    // Act
    const output = parseLine(input);

    // Assert
    assert.strictEqual(output?.answer, 'a');
    assert.strictEqual(output?.question, 'q');
    assert.strictEqual(output?.categoryNumber, '4');
    });
  });
});
