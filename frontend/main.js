const API_BASE = 'http://localhost:3000/api';

async function loadSite() {
  const res = await fetch(`${API_BASE}/public/site`);
  if (!res.ok) throw new Error('站点信息加载失败');
  const data = await res.json();

  const hero = data.sections.hero || {};
  const about = data.sections.about || {};

  document.getElementById('heroTitle').textContent = hero.title || '数字化赋能企业增长';
  document.getElementById('heroSubtitle').textContent = hero.subtitle || '';
  document.getElementById('aboutText').textContent =
    about.content || '上海思创网络科技有限公司致力于为企业提供高质量的网站建设、系统开发及数字营销服务。';

  const serviceList = document.getElementById('serviceList');
  serviceList.innerHTML = '';
  data.services.forEach((service) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h4>${service.title}</h4><p>${service.description || ''}</p>`;
    serviceList.appendChild(card);
  });
}

async function loadNews() {
  const res = await fetch(`${API_BASE}/public/news?limit=6`);
  if (!res.ok) throw new Error('新闻加载失败');
  const rows = await res.json();
  const newsList = document.getElementById('newsList');
  newsList.innerHTML = '';

  rows.forEach((item) => {
    const node = document.createElement('article');
    node.className = 'news-item';
    const date = new Date(item.published_at).toLocaleDateString('zh-CN');
    node.innerHTML = `<h4>${item.title}</h4><p>${item.summary || ''}</p><small>${date}</small>`;
    newsList.appendChild(node);
  });
}

async function bindContactForm() {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('contactMsg');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch(`${API_BASE}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || '提交失败');
      msg.textContent = data.message;
      form.reset();
    } catch (error) {
      msg.textContent = error.message;
    }
  });
}

(async function init() {
  try {
    await Promise.all([loadSite(), loadNews()]);
  } catch (error) {
    console.error(error);
  }
  bindContactForm();
})();
