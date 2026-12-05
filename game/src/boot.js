// Scene switch. Default = the B1 open-world skeleton. ?scene=duel = the B2 combat prototype.
const scene = new URLSearchParams(location.search).get('scene');
if (scene === 'duel') {
  document.title = 'Past the Last Hill - B2 duel (graybox)';
  import('./duel/main.js');
} else {
  import('./main.js');
}
