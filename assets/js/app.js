(() => {
  const form = document.querySelector('#join-form');
  const message = document.querySelector('#form-message');
  const room = document.querySelector('#room-panel');
  const nameInput = document.querySelector('#player-name');
  const codeInput = document.querySelector('#join-code');
  const leaveButton = document.querySelector('#leave-button');

  // A interface visual está pronta, mas a sinalização WebRTC e o protocolo UDP
  // ainda dependem da implementação correspondente no plugin Paper.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const player = nameInput.value.trim();
    const code = codeInput.value.trim();
    if (!player || !code) {
      message.textContent = 'Preencha seu nome e o código de acesso.';
      return;
    }
    room.hidden = false;
    room.scrollIntoView({ behavior: 'smooth', block: 'center' });
    message.textContent = 'Dados preenchidos. O servidor de voz ainda não está integrado.';
    room.querySelector('.room-empty strong').textContent = 'Integração pendente';
    room.querySelector('.room-empty p').textContent =
      'Olá, ' + player + '! O código foi preenchido, mas ainda não existe um serviço de sinalização conectado para validar ' + code + '.';
  });

  leaveButton.addEventListener('click', () => {
    room.hidden = true;
    form.reset();
    message.textContent = 'O código é gerado pelo comando do plugin no Minecraft.';
  });
})();