import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveRoute } from '../src/routes.js'

test('resolves the Starift updates page, including a trailing slash', () => {
  assert.deepEqual(resolveRoute('/starift/updates/'), {
    page: 'updates',
    productPrefix: '/starift',
  })
})

test('keeps existing Starift support routes under the Starift prefix', () => {
  assert.deepEqual(resolveRoute('/starift/support'), {
    page: 'support',
    productPrefix: '/starift',
  })
})

test('resolves Water Lu pages under the /waterlu prefix', () => {
  assert.deepEqual(resolveRoute('/waterlu/app'), { page: 'waterlu-app', productPrefix: '/waterlu' })
  assert.deepEqual(resolveRoute('/waterlu/'), { page: 'waterlu-app', productPrefix: '/waterlu' })
  assert.deepEqual(resolveRoute('/waterlu/support/'), { page: 'waterlu-support', productPrefix: '/waterlu' })
  assert.deepEqual(resolveRoute('/waterlu/privacy'), { page: 'waterlu-privacy', productPrefix: '/waterlu' })
  assert.deepEqual(resolveRoute('/waterlu/private'), { page: 'waterlu-privacy', productPrefix: '/waterlu' })
  assert.deepEqual(resolveRoute('/waterlu/terms'), { page: 'waterlu-terms', productPrefix: '/waterlu' })
})
