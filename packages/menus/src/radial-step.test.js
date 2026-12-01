import { describe, expect, test } from 'bun:test'

import { radialStep } from './radial-step.js'

const FULL = ['s0', 's1', 's2', 's3', 's4', 's5', 's6', 's7']
const THREE = ['s0', 's1', 's2', undefined, undefined, undefined, undefined, undefined]
const GAPPED = [undefined, 's1', undefined, undefined, undefined, 's5']

/** @type {readonly string[]} */
const EMPTY = []

describe('radialStep', () => {
  test.each([
    [0, 's0'],
    [2, 's2'],
    [4, 's4'],
    [6, 's6'],
  ])('points to slot %d when every slot is filled', (slot, key) => {
    expect(radialStep(() => FULL).toward(slot)).toBe(key)
  })

  test('points to the nearest filled slot clockwise first', () => {
    const slots = radialStep(() => THREE)
    expect([slots.toward(4), slots.toward(6)]).toEqual(['s2', 's0'])
    expect(radialStep(() => EMPTY).toward(0)).toBeUndefined()
  })

  test('steps round the filled slots both ways', async () => {
    const { step } = radialStep(() => THREE)
    expect(await Promise.all([step(undefined, 1), step('s2', 1), step('s0', -1), step(undefined, -1)])).toEqual([
      's0',
      's0',
      's2',
      's2',
    ])
    expect(await radialStep(() => EMPTY).step(undefined, 1)).toBeUndefined()
  })

  test('steps over empty slots, and points round a circle of any size', async () => {
    const slots = radialStep(() => GAPPED)
    expect([await slots.step(undefined, 1), await slots.step('s1', 1), slots.toward(0), slots.toward(3)]).toEqual([
      's1',
      's5',
      's1',
      's5',
    ])
  })
})
