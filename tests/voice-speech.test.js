import assert from "node:assert/strict";
import test from "node:test";

import { sanFromSpeech } from "../src/voice/sanFromSpeech.js";

test("speech parsing covers castling, piece moves, captures, and checks", () => {
  assert.equal(sanFromSpeech("castle king side"), "O-O");
  assert.equal(sanFromSpeech("castle queen side"), "O-O-O");
  assert.equal(sanFromSpeech("knight f three"), "Nf3");
  assert.equal(sanFromSpeech("bishop takes e five check"), "Bxe5+");
  assert.equal(sanFromSpeech("queen takes e eight check"), "Qxe8+");
});

test("speech parsing covers pawn moves and promotion captures", () => {
  assert.equal(sanFromSpeech("e four"), "e4");
  assert.equal(
    sanFromSpeech("d takes e eight promote to queen check"),
    "dxe8=Q+",
  );
});

test("promotion targets are not mistaken for moving pieces", () => {
  assert.equal(sanFromSpeech("e eight promote to queen"), "e8=Q");
  assert.equal(sanFromSpeech("dee takes e8 promoting to a knight"), "dxe8=N");
  assert.equal(sanFromSpeech("e eight queen check"), "e8=Q+");
  assert.equal(sanFromSpeech("b takes a one rook"), "bxa1=R");
});

test("empty or punctuation-only speech does not produce SAN", () => {
  assert.equal(sanFromSpeech(""), "");
  assert.equal(sanFromSpeech(null), "");
  assert.equal(sanFromSpeech("..."), "");
});
