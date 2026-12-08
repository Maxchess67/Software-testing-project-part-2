import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import add from '../src/add.js'
import at from '../src/at.js'
import defaultTo from '../src/defaultTo.js'
import eq from '../src/eq.js'
import filter from '../src/filter.js'
import get from '../src/get.js'
import keys from '../src/keys.js'
import reduce from '../src/reduce.js'
import toNumber from '../src/toNumber.js'
import words from '../src/words.js'

describe('add.js — Part 1 planned cases', () => {
  it('adds 25 and 5', () => {
    assert.equal(add(25, 5), 30)
  })

  it('returns 6 when the second argument is undefined', () => {
    assert.equal(add(6, undefined), 6)
  })

  it('concatenates string values', () => {
    assert.equal(add('6', '4'), '64')
  })

  it('preserves JavaScript floating-point addition behavior', () => {
    assert.equal(add(0.1, 0.2), 0.30000000000000004)
  })

  it('concatenates a number with a nonnumeric string', () => {
    assert.equal(add(3, 'should not work'), '3should not work')
  })

  it('returns NaN when an array cannot be converted to a number', () => {
    assert.ok(Number.isNaN(add([1, 3], 2)))
  })

  it('concatenates two nonnumeric strings without a separator', () => {
    assert.equal(add('definitively', 'should not work'), 'definitivelyshould not work')
  })
})

describe('add.js — AI-assisted cases', () => {
  it('returns the configured default when both arguments are undefined', () => {
    assert.equal(add(undefined, undefined), 0)
  })

  it('adds a number and a string by converting both operands to strings', () => {
    assert.equal(add(5, '4'), '54')
  })
})

describe('toNumber.js — Part 1 planned cases', () => {
  it('returns a number input unchanged', () => {
    assert.equal(toNumber(450), 450)
  })

  it('converts an empty string to zero', () => {
    assert.equal(toNumber(''), 0)
  })

  it('converts a number with a unit suffix to NaN', () => {
    assert.ok(Number.isNaN(toNumber('450kg')))
  })

  it('converts a comma-decimal string to NaN', () => {
    assert.ok(Number.isNaN(toNumber('19,99')))
  })
})

describe('toNumber.js — AI-assisted cases', () => {
  it('converts whitespace-only strings to zero', () => {
    assert.equal(toNumber(' \t\n '), 0)
  })

  it('parses binary and octal string prefixes', () => {
    assert.equal(toNumber('0b101'), 5)
    assert.equal(toNumber('0o17'), 15)
  })

  it('returns NaN for signed hexadecimal strings', () => {
    assert.ok(Number.isNaN(toNumber('-0x1')))
  })

  it('converts a valid decimal string', () => {
    assert.equal(toNumber(' 3.25 '), 3.25)
  })

  it('preserves positive and negative zero', () => {
    assert.equal(Object.is(toNumber(-0), -0), true)
    assert.equal(Object.is(toNumber('-0'), -0), true)
  })

  it('returns NaN for symbol values', () => {
    assert.ok(Number.isNaN(toNumber(Symbol('value'))))
  })

  it('converts objects through a primitive valueOf result', () => {
    assert.equal(toNumber({ valueOf: () => '42' }), 42)
  })

  it('converts an object returned by valueOf through its string representation', () => {
    const value = {
      valueOf: () => ({ toString: () => '27' })
    }

    assert.equal(toNumber(value), 27)
  })

  it('converts objects whose valueOf is not callable through their string representation', () => {
    const value = {
      valueOf: null,
      toString: () => '18'
    }

    assert.equal(toNumber(value), 18)
  })

  it('converts booleans and nullish values using numeric coercion', () => {
    assert.equal(toNumber(true), 1)
    assert.equal(toNumber(false), 0)
    assert.equal(toNumber(null), 0)
    assert.ok(Number.isNaN(toNumber(undefined)))
  })

  it('preserves negative zero returned by an object valueOf method', () => {
    assert.equal(Object.is(toNumber({ valueOf: () => -0 }), -0), true)
  })
})

describe('eq.js', () => {
  it("compares values using the implementation's loose equality check", () => {
    assert.equal(eq('same', 'same'), true)
    assert.equal(eq('1', 1), true)
    assert.equal(eq(1, 2), false)
  })

  it('treats NaN values and signed zeroes as equivalent', () => {
    assert.equal(eq(NaN, NaN), true)
    assert.equal(eq(0, -0), true)
  })

  it('compares objects by identity', () => {
    const value = { key: 1 }
    assert.equal(eq(value, value), true)
    assert.equal(eq(value, { key: 1 }), false)
  })
})

describe('get.js', () => {
  const object = { users: [{ profile: { name: 'Ada' } }], nullable: null }

  it('resolves dotted and bracketed nested paths', () => {
    assert.equal(get(object, 'users[0].profile.name'), 'Ada')
  })

  it('resolves an array path and returns a default for a missing path', () => {
    assert.equal(get(object, ['users', '0', 'profile', 'name']), 'Ada')
    assert.equal(get(object, 'users[1].name', 'unknown'), 'unknown')
  })

  it('returns undefined for nullish objects and preserves existing null values', () => {
    assert.equal(get(null, 'name'), undefined)
    assert.equal(get(undefined, 'name', 'unknown'), 'unknown')
    assert.equal(get(object, 'nullable', 'unknown'), null)
  })
})

describe('words.js', () => {
  it('splits a punctuated phrase into words', () => {
    assert.deepEqual(words('fred, barney, & pebbles'), ['fred', 'barney', 'pebbles'])
  })

  it('supports a custom matching pattern', () => {
    assert.deepEqual(words('fred, barney, & pebbles', /[^, ]+/g), [
      'fred',
      'barney',
      '&',
      'pebbles'
    ])
  })

  it('handles Unicode words and strings with no matches', () => {
    assert.deepEqual(words('café'), ['café'])
    assert.deepEqual(words('...'), [])
  })

  it('splits plain ASCII text through the ASCII word-processing path', () => {
    assert.deepEqual(words('alpha beta gamma'), ['alpha', 'beta', 'gamma'])
  })

  it('returns an empty array when a custom pattern has no matches', () => {
    assert.deepEqual(words('no digits here', /\d+/g), [])
  })
})

describe('reduce.js', () => {
  it('reduces an array using an explicit accumulator', () => {
    assert.equal(reduce([1, 2, 3], (sum, value) => sum + value, 0), 6)
  })

  it('uses the first array value when no accumulator is provided', () => {
    assert.equal(reduce([2, 3, 4], (sum, value) => sum + value), 9)
  })

  it('reduces object values and returns undefined for an empty array without an accumulator', () => {
    assert.equal(reduce({ first: 2, second: 3 }, (sum, value) => sum + value), 5)
    assert.equal(reduce([], (sum, value) => sum + value), undefined)
  })

  it('returns the initial accumulator for an empty array', () => {
    const initial = { total: 0 }
    assert.equal(reduce([], (sum, value) => sum + value, initial), initial)
  })
})

describe('at.js', () => {
  const object = { users: [{ name: 'Ada' }, { name: 'Grace' }] }

  it('returns values at multiple nested paths', () => {
    assert.deepEqual(at(object, 'users[0].name', 'users[1].name'), ['Ada', 'Grace'])
  })

  it('accepts a list of paths and includes undefined for missing paths', () => {
    assert.deepEqual(at(object, ['users[1].name', 'missing']), ['Grace', undefined])
  })

  it('returns one undefined value for a nullish object and requested path', () => {
    assert.deepEqual(at(null, 'name'), [undefined])
  })
})

describe('defaultTo.js', () => {
  it('uses the default for null and undefined', () => {
    assert.equal(defaultTo(null, 'fallback'), 'fallback')
    assert.equal(defaultTo(undefined, 'fallback'), 'fallback')
  })

  it('preserves other values, including falsy values and NaN', () => {
    assert.equal(defaultTo(0, 10), 0)
    assert.equal(defaultTo(false, true), false)
    assert.equal(defaultTo('', 'fallback'), '')
    assert.ok(Number.isNaN(defaultTo(NaN, 10)))
  })
})

describe('filter.js', () => {
  it('returns matching values in a new array and passes predicate arguments', () => {
    const input = [1, 2, 3]
    const result = filter(input, (value, index, array) => {
      assert.equal(array, input)
      assert.equal(index, value - 1)
      return value > 1
    })

    assert.deepEqual(result, [2, 3])
    assert.notEqual(result, input)
  })

  it("returns the implementation's empty placeholder when there are no matches", () => {
    assert.deepEqual(filter([1, 2], () => false), [[]])
    assert.deepEqual(filter([], () => true), [[]])
  })

  it('returns the implementation result for null and undefined arrays without calling the predicate', () => {
    const predicate = () => assert.fail('predicate should not run for nullish arrays')

    assert.deepEqual(filter(null, predicate), [[]])
    assert.deepEqual(filter(undefined, predicate), [[]])
  })
})

describe('keys.js', () => {
  it('returns own enumerable keys and excludes inherited keys', () => {
    const prototype = { inherited: true }
    const object = Object.assign(Object.create(prototype), { own: true })
    assert.deepEqual(keys(object), ['own'])
  })

  it('returns index keys for arrays and strings', () => {
    assert.deepEqual(keys(['a', 'b']), ['0', '1'])
    assert.deepEqual(keys('hi'), ['0', '1'])
  })

  it('returns no keys for nullish values', () => {
    assert.deepEqual(keys(null), [])
    assert.deepEqual(keys(undefined), [])
  })
})
