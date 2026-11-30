import test from "node:test";
import assert from "node:assert/strict";
import { carouselIndex, scrollProgress, storyYearOpacity, whyRowProgress } from "../lib/home-motion.ts";

test("hero advances from ABCD and loops after the last marker", () => {
  assert.equal(carouselIndex(0, 1, 5), 1);
  assert.equal(carouselIndex(4, 1, 5), 0);
  assert.equal(carouselIndex(0, -1, 5), 4);
});

test("product card travel follows scroll through a bounded interval", () => {
  assert.equal(scrollProgress(60, 120, 720), 0);
  assert.equal(scrollProgress(420, 120, 720), 0.5);
  assert.equal(scrollProgress(800, 120, 720), 1);
});

test("Why ROBOTRO collapses earlier rows before later rows", () => {
  assert.equal(whyRowProgress(0, 0), 0);
  assert.equal(whyRowProgress(0.1, 0), 0.5);
  assert.equal(whyRowProgress(0.1, 1), 0);
  assert.equal(whyRowProgress(0.3, 0), 1);
  assert.ok(Math.abs(whyRowProgress(0.3, 1) - 0.5) < 1e-8);
  assert.equal(whyRowProgress(0.5, 3), 0);
  assert.equal(whyRowProgress(1, 4), 1);
});

test("a timeline year takes three times the previous scroll distance to become fully visible", () => {
  assert.equal(storyYearOpacity(80, 1000), 0.12);
  assert.ok(Math.abs(storyYearOpacity(395, 1000) - 0.56) < 1e-8);
  assert.equal(storyYearOpacity(710, 1000), 1);
});
