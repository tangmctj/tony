const API_BASE = 'http://localhost:3000/api';
let token = localStorage.getItem('adminToken') || '';

const loginPanel = document.getElementById('loginPanel');
const adminPanel = document.getElementById('adminPanel');

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  };
}

function setAdminVisible(visible) {
  loginPanel.classList.toggle('hidden', visible);
  adminPanel.classList.toggle('hidden', !visible);
}

async function fetchNews() {
  const res = await fetch(`${API_BASE}/admin/news`, { headers: authHeaders() });
  if (!res.ok) throw new Error('新闻列表加载失败');
  const rows = await res.json();
  const tbody = document.getElementById('newsTable');
  tbody.innerHTML = '';

  rows.forEach((item) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.id}</td>
      <td>${item.title}</td>
      <td>${new Date(item.published_at).toLocaleString('zh-CN')}</td>
      <td>${item.is_published ? '已发布' : '草稿'}</td>
      <td><button data-id="${item.id}">删除</button></td>
    `;
    tr.querySelector('button').addEventListener('click', () => deleteNews(item.id));
    tbody.appendChild(tr);
  });
}

async function deleteNews(id) {
  const res = await fetch(`${API_BASE}/admin/news/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || '删除失败');
  }
  fetchNews();
}

document.getElementById('loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(event.target).entries());
  const msg = document.getElementById('loginMsg');

  try {
    const res = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || '登录失败');
    token = data.token;
    localStorage.setItem('adminToken', token);
    setAdminVisible(true);
    fetchNews();
  } catch (error) {
    msg.textContent = error.message;
  }
});

document.getElementById('newsForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const payload = Object.fromEntries(formData.entries());
  payload.is_published = formData.get('is_published') === 'on';

  try {
    const res = await fetch(`${API_BASE}/admin/news`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || '新增失败');
    event.target.reset();
    fetchNews();
  } catch (error) {
    alert(error.message);
  }
});

(async function init() {
  if (!token) return;
  try {
    setAdminVisible(true);
    await fetchNews();
  } catch (error) {
    token = '';
    localStorage.removeItem('adminToken');
    setAdminVisible(false);
  }
})();
