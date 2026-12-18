// npm run check : the numbers a buyer relies on. Plot areas must match the printed plan and WhatsApp links must reach Harshit.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { harshit, deepak, wa } from './src/content.ts'
import { BANDS, bandOf } from './src/bands.ts'

const plan = JSON.parse(readFileSync(new URL('./src/data/plan.json', import.meta.url)))
const area = (p) => Math.abs(p.reduce((a, [x, y], i) => a + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0)) / 2

assert.equal(plan.plots.length, 31)
assert.equal(plan.shops.length, 16)
assert.deepEqual(plan.plots.map((p) => +p.id).sort((a, b) => a - b), Array.from({ length: 31 }, (_, i) => i + 1))
for (const p of plan.plots) {
  const yd = area(p.p) / 9
  assert.ok(Math.abs(yd - p.yd) / p.yd < 0.002, `plot ${p.id}: drawn ${yd.toFixed(2)}, printed ${p.yd}`)
}
assert.equal(BANDS.reduce((n, _, i) => n + plan.plots.filter((p) => bandOf(p.yd) === i).length, 0), 31)

for (const { phone } of [harshit, deepak]) assert.match(phone, /^[6-9]\d{9}$/)
const u = new URL(wa('A & B, 25′ × 54′?\nnext line'))
assert.equal(u.origin + u.pathname, `https://wa.me/91${harshit.phone}`)
assert.equal(u.searchParams.get('text'), 'A & B, 25′ × 54′?\nnext line')
console.log('ok: 31 plot areas match the plan, 16 shops, contact links work')
