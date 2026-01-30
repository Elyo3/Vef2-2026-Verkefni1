import assert from "node:assert";
import { describe, it } from "node:test";
import { parseLine } from "./parse.js";

// ER AÐ SLEPPA TESTS ÚTAF TIME CONSTRAINTS //

describe("parse", () => {
  describe("parseLines", () => {
    it("returns null for empty line", () => {
      assert.equal(parseLine("", 1), null);
    });
  });
  +describe("parseLine", () => {
    it("should parse a legit question string", () => {
      // Arrange
      const input = "4,,2,3,q,a";

      // Act
      const output = parseLine(input);

      // Assert
      assert.strictEqual(output?.answer, "a");
      assert.strictEqual(output?.question, "q");
      assert.strictEqual(output?.categoryNumber, 4);
    });
  });
  +describe("parseLine", () => {
    it("should handle comma inside the quoted answer", () => {
      // Arrange
      const input = '2,Eðlisfræði,3,,Hvað er ljóshraði margir km/s í tómarúmi,"299792,5"';

      // Act
      const output = parseLine(input);

      // Assert
      assert.equal(output?.answer, "299792,5");
      assert.match(output?.question, /tómarúmi\?/);
    });
  });
});
