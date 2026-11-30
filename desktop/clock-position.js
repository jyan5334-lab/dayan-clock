lucide.createIcons();
let pointerId = null;
let pointerMode = 'move';
const send = (event, phase) => window.clockPosition.pointer({ phase, mode: pointerMode, x: event.screenX, y: event.screenY });
document.body.addEventListener('pointerdown', event => {
  if (event.button !== 0 || event.target.closest('#cancel,#done')) return;
  pointerMode = event.target.closest('#resize') ? 'resize' : 'move';
  pointerId = event.pointerId;
  document.body.classList.add('dragging');
  document.body.setPointerCapture(pointerId);
  send(event, 'start');
  event.preventDefault();
});
document.body.addEventListener('pointermove', event => { if (event.pointerId === pointerId) send(event, 'move'); });
const finish = event => {
  if (event.pointerId !== pointerId) return;
  pointerId = null;
  document.body.classList.remove('dragging');
  send(event, event.type === 'pointercancel' ? 'cancel' : 'end');
};
document.body.addEventListener('pointerup', finish);
document.body.addEventListener('pointercancel', finish);
document.body.addEventListener('lostpointercapture', finish);
document.getElementById('done').addEventListener('click', () => window.clockPosition.done());
document.getElementById('cancel').addEventListener('click', () => window.clockPosition.cancel());
document.addEventListener('keydown', event => { if (event.key === 'Escape') window.clockPosition.cancel(); });
