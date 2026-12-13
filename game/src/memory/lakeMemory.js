// THE LAKE REMEMBERS: a named memory system shown in the HUD. It keeps
// every cast, the best fish, snapped lines and deeds across days.
export function newMemory() {
  return { casts: 0, catches: 0, snaps: 0, fightsWon: 0, coins: 0,
    bestStreak: 0, ordersDone: 0, deepest: 0, heaviestKg: 0, days: 0,
    sGrades: 0, species: new Set(), deeds: [] };
}
export function remember(mem, deed) {
  mem.deeds.unshift(deed);
  if (mem.deeds.length > 6) mem.deeds.pop();
}
export function memoryLine(mem) {
  return `THE LAKE REMEMBERS ${mem.casts} CASTS · ${mem.catches} CAUGHT · ${mem.snaps} SNAPPED`;
}
