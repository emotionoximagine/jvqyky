// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const names = ['theme', 'up', 'corners', 'glass', 'font', 'grid', 'motion'];
const apply = () => {
  const picked = new URLSearchParams(location.hash.slice(1));
  for (const name of names) {
    const value = picked.get(name);
    if (value) document.documentElement.setAttribute(`data-${name}`, value);
  }
};
addEventListener('hashchange', apply);
apply();
