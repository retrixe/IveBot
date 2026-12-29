import assert from 'node:assert/strict'
import { test } from 'node:test'
import { handleRandomword } from './randomword.ts'

void test('/randomword gives a single word at both ends of the random range', t => {
  let value = 0
  t.mock.method(Math, 'random', () => value)
  const first = handleRandomword.generator()
  value = 1 - Number.EPSILON
  const last = handleRandomword.generator()

  assert.match(first, /^[a-z]+$/)
  assert.match(last, /^[a-z]+$/)
  assert.notEqual(first, last)
})
