document.addEventListener("DOMContentLoaded", function () {
    const searchBtn = document.querySelector('.btn');
    const searchInput = document.querySelector('.srch');
    const joinBtn = document.querySelector('.cn');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query === '') {
                alert('Please type something to search!');
            } else {
                alert('Searching for "${query}"...');
            }
        });
    }

    if (joinBtn) {
        joinBtn.addEventListener('click', () => {
            alert('Welcome to ShopEase! 🎉');
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById('loginBtn');

  loginBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (email === '' || password === '') {
      alert('Please fill in all fields!');
    } 
    else if (email === 'admin@example.com' && password === '12345') {
      alert('Login successful 🎉');
      window.location.href = 'index.html';
    } 
    else {
      alert('Invalid email or password ❌');
    }
  });
});
