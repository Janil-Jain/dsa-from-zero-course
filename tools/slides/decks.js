"use strict";
// All ten lectures, in order.
let b = [];
try { b = require("./decks-b"); } catch (e) { if (e.code !== "MODULE_NOT_FOUND" || !/decks-b/.test(e.message)) throw e; }
module.exports = require("./decks-a").concat(b);
