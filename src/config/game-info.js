// What the Library Game Hub shows about YOUR game (Hub Contract, rule 1).
const pkg = require('../../package.json');

module.exports = {
  slug: 'library-mayhem',
  name: 'Library Mayhem',
  team: 'Team 12 (3-2)',
  developer: 'Jonel347',
  description: 'A multiplayer library game where players answer questions, earn Stars, and work together to keep the Chaos Meter under control.',
  min_players: 2,
  max_players: 15,
  version: pkg.version,
};