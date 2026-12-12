export function makeDeck(ids, random = Math.random) {
  if (!Array.isArray(ids) || ids.length < 1 || new Set(ids).size !== ids.length)
    throw new TypeError("Expected unique card identities");
  const deck = ids.flatMap((id) => [id, id]);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
export function start(deck) {
  if (
    !Array.isArray(deck) ||
    !deck.length ||
    deck.length % 2 ||
    [...new Set(deck)].some((id) => deck.filter((x) => x === id).length !== 2)
  )
    throw new TypeError("Deck must contain exactly two of each identity");
  return { deck: [...deck], open: [], matched: [], moves: 0 };
}
export function flip(state, index) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= state.deck.length ||
    state.open.includes(index) ||
    state.matched.includes(index) ||
    state.open.length === 2
  )
    return state;
  const open = [...state.open, index];
  if (open.length === 1) return { ...state, open };
  const match = state.deck[open[0]] === state.deck[open[1]];
  return {
    ...state,
    open: match ? [] : open,
    matched: match ? [...state.matched, ...open] : state.matched,
    moves: state.moves + 1,
  };
}
export function conceal(state) {
  return state.open.length === 2 ? { ...state, open: [] } : state;
}
export function completed(state) {
  return state.matched.length === state.deck.length;
}
