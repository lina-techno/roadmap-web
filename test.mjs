import test from 'node:test';import assert from 'node:assert/strict';import {stages,topics} from './data.mjs';
test('7 étapes et sujets uniques',()=>{assert.equal(stages.length,7);assert.equal(new Set(topics.map(t=>t.title)).size,topics.length);assert.ok(topics.length>=50);assert.ok(topics.every(t=>t.task&&t.url.startsWith('https://')));});
