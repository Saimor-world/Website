const picker = document.querySelector('.room-switch');
const rooms = [...document.querySelectorAll('.house-room')];
const approve = document.querySelector('#approve');
const status = document.querySelector('#cash-status');
const cashAction = document.querySelector('#cash-action');

function openRoom(id, moveFocus = false) {
  for (const room of rooms) room.hidden = room.id !== id;
  for (const button of picker.children) {
    const selected = button.dataset.room === id;
    button.setAttribute('aria-pressed', String(selected));
    if (selected && moveFocus) button.focus();
  }
}

picker.addEventListener('click', event => {
  const button = event.target.closest('[data-room]');
  if (button) openRoom(button.dataset.room);
});
for (const button of document.querySelectorAll('[data-go]')) {
  button.addEventListener('click', () => openRoom(button.dataset.go, true));
}
approve.addEventListener('click', () => {
  status.textContent = 'Storyboard freigegeben. Der Rechnungsentwurf ist bereit, das Honorar ist noch offen.';
  approve.textContent = 'Rechnungsentwurf ansehen →';
  cashAction.textContent = 'Storyboard ansehen →';
  openRoom('cash', true);
});
openRoom('desk');
picker.hidden = false;
for (const button of document.querySelectorAll('.room-action')) button.hidden = false;
