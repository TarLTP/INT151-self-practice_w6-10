    const form = document.getElementById('signupForm');
    const msg = document.getElementById('message');

    form.addEventListener('submit', e => {
      e.preventDefault(); // ป้องกันการ refresh หน้า

      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      const confirm = document.getElementById('confirm').value.trim();

      if (!username || !email || !password || !confirm) {
        msg.textContent = 'missing some values, please try again!';
        msg.style.color = 'red';
      } else if (password !== confirm) {
        msg.textContent = 'password and confirm do not match, check again';
        msg.style.color = 'red';
      } else {
        msg.textContent = 'your data completed';
        msg.style.color = 'green';
      }
    });