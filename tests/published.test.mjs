import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isPublished } from '../src/published.ts';

// The moment the daily rebuild starts, on a fixed day.
const now = new Date('2027-01-07T00:17:00Z');

const cases = [
  ['dated yesterday', { date: '2027-01-06' }, true],
  ['dated today', { date: '2027-01-07' }, true],
  ['dated tomorrow', { date: '2027-01-08' }, false],
  ['draft dated yesterday', { date: '2027-01-06', draft: true }, false],
  ['draft dated today', { date: '2027-01-07', draft: true }, false],
  ['draft dated tomorrow', { date: '2027-01-08', draft: true }, false],
];

for (const [name, { date, draft = false }, visible] of cases) {
  test(`a post ${name} is ${visible ? 'visible' : 'hidden'}`, () => {
    assert.equal(isPublished({ date: new Date(date), draft }, now), visible);
  });
}

test('a post appears at midnight UTC on its date, not before', () => {
  const post = { date: new Date('2027-01-07') };
  assert.equal(isPublished(post, new Date('2027-01-06T23:59:59.999Z')), false);
  assert.equal(isPublished(post, new Date('2027-01-07T00:00:00Z')), true);
});
