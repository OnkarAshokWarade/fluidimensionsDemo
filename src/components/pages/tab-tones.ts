// Colour tones for the industry pages' "Where we can help" tabs and panels: a coloured top bar and number tile per
// tab, in the same family as the cards on the About page.
const tones = [
  { num: 'bg-sky-600', border: 'border-sky-200', bar: 'border-t-sky-500' },
  { num: 'bg-emerald-600', border: 'border-emerald-200', bar: 'border-t-emerald-500' },
  { num: 'bg-violet-600', border: 'border-violet-200', bar: 'border-t-violet-500' },
  { num: 'bg-amber-600', border: 'border-amber-200', bar: 'border-t-amber-500' },
  { num: 'bg-rose-600', border: 'border-rose-200', bar: 'border-t-rose-500' },
  { num: 'bg-cyan-600', border: 'border-cyan-200', bar: 'border-t-cyan-500' },
];
export const tabTone = (i: number) => tones[i % tones.length];
