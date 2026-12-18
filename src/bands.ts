/** Plot size bands, used by the plan and its filter buttons. */
export const BANDS = [
  { label: '84.80 to 129.87', max: 140 },
  { label: '150', max: 152 },
  { label: '154.41 to 189.64', max: Infinity },
]
export const bandOf = (yd: number) => BANDS.findIndex((b) => yd < b.max)
