/* ============================================================
   DatStory – taikhoan.js
   Quản lý đăng ký / đăng nhập / đăng xuất
   ============================================================ */

let currentUser = null;

const isValidEmail = e => /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(e);
const isValidPhone = p => /^(0[3|5|7|8|9])[0-9]{8}$/.test(p);

function scrollToMsg(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior:'smooth', block:'center' });
    el.style.transform = 'scale(1.02)';
    setTimeout(() => { el.style.transform = 'scale(1)'; }, 400);
}

function showMessage(id, text, type) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.className = 'msg ' + type;
    clearTimeout(el._t);
    el._t = setTimeout(() => {
        el.textContent = '';
        el.className = 'msg';
    }, 4500);
}

/* ── Đăng ký ── */
function handleRegister(e) {
    e.preventDefault();
    const fullname        = document.getElementById('fullname').value.trim();
    const email           = document.getElementById('email').value.trim();
    const phone           = document.getElementById('phone').value.trim();
    const address         = document.getElementById('address').value.trim();
    const password        = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    const fail = (msg) => { showMessage('registerMsg', msg, 'error'); scrollToMsg('registerMsg'); };

    if (!fullname)                  return fail('❌ Vui lòng nhập họ và tên!');
    if (!email)                     return fail('❌ Vui lòng nhập địa chỉ email!');
    if (!isValidEmail(email))       return fail('❌ Email không hợp lệ! Vui lòng nhập đúng định dạng (ví dụ: ten@example.com)');
    if (!phone)                     return fail('❌ Vui lòng nhập số điện thoại!');
    if (!isValidPhone(phone))       return fail('❌ Số điện thoại không hợp lệ! Cần bắt đầu bằng 03/05/07/08/09 và đủ 10 số');
    if (!address)                   return fail('❌ Vui lòng nhập địa chỉ!');
    if (!password)                  return fail('❌ Vui lòng nhập mật khẩu!');
    if (password.length < 6)        return fail('❌ Mật khẩu phải có ít nhất 6 ký tự!');
    if (password !== confirmPassword) return fail('❌ Mật khẩu xác nhận không khớp!');

    const users = JSON.parse(localStorage.getItem('users_datstory')) || [];
    if (users.find(u => u.email === email)) return fail('❌ Email này đã được đăng ký! Vui lòng dùng email khác.');

    users.push({ id:Date.now(), fullname, email, phone, address, password });
    localStorage.setItem('users_datstory', JSON.stringify(users));
    showMessage('registerMsg', '✅ Đăng ký thành công! Đang chuyển đến trang đăng nhập…', 'success');
    scrollToMsg('registerMsg');
    setTimeout(() => { window.location.href = 'dangnhap.html'; }, 1600);
}

/* ── Đăng nhập ── */
function handleLogin(e) {
    e.preventDefault();
    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const fail = (msg) => { showMessage('loginMsg', msg, 'error'); scrollToMsg('loginMsg'); };

    if (!email)               return fail('❌ Vui lòng nhập email!');
    if (!isValidEmail(email)) return fail('❌ Email không hợp lệ!');
    if (!password)            return fail('❌ Vui lòng nhập mật khẩu!');

    const users = JSON.parse(localStorage.getItem('users_datstory')) || [];
    const user  = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser_datstory', JSON.stringify(user));
        showMessage('loginMsg', '✅ Đăng nhập thành công!', 'success');
        scrollToMsg('loginMsg');
        setTimeout(() => {
            const ret = sessionStorage.getItem('returnUrl') || 'index.html';
            sessionStorage.removeItem('returnUrl');
            window.location.href = ret;
        }, 1000);
    } else {
        fail('❌ Email hoặc mật khẩu không đúng! Vui lòng thử lại.');
    }
}

/* ── Đăng xuất ── */
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser_datstory');
    updateAuthUI();
    window.location.href = 'index.html';
}

/* ── Cập nhật UI ── */
function updateAuthUI() {
    const authLink = document.getElementById('authLink');
    if (!authLink) return;

    const checkoutBtn     = document.getElementById('checkoutBtn');
    const loginRequiredMsg = document.getElementById('loginRequiredMsg');

    if (currentUser) {
        const shortName = currentUser.fullname.split(' ').pop();
        authLink.innerHTML = `👤 ${shortName} ▼`;
        if (!document.getElementById('userDropdown')) {
            const ul = document.createElement('ul');
            ul.id = 'userDropdown';
            ul.className = 'submenu user-menu';
            ul.innerHTML = `
                <li><a href="#">👤 Tài khoản của tôi</a></li>
                <li><a href="#" onclick="logout(); return false;">🚪 Đăng xuất</a></li>`;
            authLink.parentElement.appendChild(ul);
        }
        if (checkoutBtn)      checkoutBtn.disabled = false;
        if (loginRequiredMsg) loginRequiredMsg.style.display = 'none';
    } else {
        authLink.innerHTML = '🔑 Đăng nhập';
        const old = document.getElementById('userDropdown');
        if (old) old.remove();
        if (checkoutBtn)      checkoutBtn.disabled = true;
        if (loginRequiredMsg) loginRequiredMsg.style.display = 'block';
    }
}

/* ── Tiện ích công khai ── */
function isLoggedIn()    { return currentUser !== null; }
function getCurrentUser(){ return currentUser; }

/* ── Init ── */
function initAuth() {
    const saved = localStorage.getItem('currentUser_datstory');
    if (saved) { currentUser = JSON.parse(saved); }
    updateAuthUI();

    const rf = document.getElementById('registerForm');
    if (rf) rf.addEventListener('submit', handleRegister);

    const lf = document.getElementById('loginForm');
    if (lf) lf.addEventListener('submit', handleLogin);
}

document.addEventListener('DOMContentLoaded', initAuth);
