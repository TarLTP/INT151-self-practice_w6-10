    const typingArea = document.getElementById('typingArea');
    const keyLog = document.getElementById('keyLog');

    typingArea.addEventListener('keydown', event => {
      const p = document.createElement('p');
      if (event.key === 'Enter') {
        p.style.color = 'blue';
        p.textContent = 'You pressed: Enter';
      } else {
        p.style.color = 'black';
        p.textContent = `You pressed: ${event.key}`;
      }
      keyLog.appendChild(p);
    });
