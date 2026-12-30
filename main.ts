// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].slice(0, -2) + 'out', readFileSync('/input/' + readdirSync('/input')[0], 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
