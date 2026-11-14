/**
 * AutoInvoice Pro - Client-Side SaaS Application Entrypoint
 * Initializes State, Company Selector, Router, In-App Assistant, and Top User Menu.
 */
document.addEventListener('DOMContentLoaded', async () => {
  console.log('⚡ Initializing AutoInvoice Pro Multi-Company SaaS Platform...');

  // Initialize State & verify authentication session
  await State.init();

  // Render Sidebar Company Switcher
  CompanySelector.render();

  // Render In-App Floating AI Assistant
  Assistant.render();

  // Initialize SPA Router
  Router.init();

  // Bind Top Bar User Profile Menu Dropdown
  const userBtn = document.getElementById('topUserBtn');
  const userDropdown = document.getElementById('topUserDropdown');
  if (userBtn && userDropdown) {
    userBtn.onclick = (e) => {
      e.stopPropagation();
      const open = userDropdown.style.display === 'block';
      userDropdown.style.display = open ? 'none' : 'block';
    };
    document.addEventListener('click', (e) => {
      if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.style.display = 'none';
      }
    });
  }

  // Bind Top Bar Logout Button
  document.getElementById('topBtnLogout')?.addEventListener('click', (e) => {
    e.preventDefault();
    State.logout();
  });

  // Listen for global shortcuts
  document.addEventListener('keydown', (e) => {
    // Quick New Invoice: Ctrl+N / Cmd+N
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
      e.preventDefault();
      window.location.hash = '#invoices/new';
    }
  });

  console.log('✅ AutoInvoice Pro ready.');
});
