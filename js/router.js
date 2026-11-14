/**
 * Hash-based Single Page Application (SPA) Router for AutoInvoice Pro
 * Seamlessly manages Public Landing Page, Auth States, Onboarding Wizard, and Authenticated SaaS Views.
 */
const Router = {
  routes: {},

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('companyChanged', () => this.handleRoute());
    this.handleRoute();
  },

  handleRoute() {
    const rawHash = window.location.hash.slice(1) || '';
    const [pathPart, queryPart] = rawHash.split('?');
    const path = pathPart.replace(/^\/+|\/+$/g, '');

    const landingRoot = document.getElementById('landingViewRoot');
    const saasRoot = document.getElementById('saasAppRoot');
    const container = document.getElementById('appView');

    // Handle Auth Modals direct hash triggers
    if (path === 'login') {
      AuthModal.open('login');
    } else if (path === 'signup') {
      AuthModal.open('signup');
    }

    // Unauthenticated User -> Render Public Landing Page
    if (!State.isAuthenticated) {
      if (saasRoot) saasRoot.style.display = 'none';
      if (landingRoot) {
        landingRoot.style.display = 'block';
        LandingView.render(landingRoot);
      }
      return;
    }

    // Authenticated User -> Render SaaS App Workspace
    if (landingRoot) landingRoot.style.display = 'none';
    if (saasRoot) saasRoot.style.display = 'flex';

    // Sync User Identity in Navigation Top Bar & Sidebar Footer
    if (State.currentUser) {
      const initials = (State.currentUser.name || 'User')
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

      const topAvatar = document.getElementById('topUserAvatar');
      const topName = document.getElementById('topUserName');
      const topEmail = document.getElementById('topUserEmail');
      const sideAvatar = document.getElementById('sidebarUserAvatar');
      const sideName = document.getElementById('sidebarUserName');
      const sideEmail = document.getElementById('sidebarUserEmail');

      if (topAvatar) topAvatar.innerText = initials;
      if (topName) topName.innerText = State.currentUser.name || 'Account';
      if (topEmail) topEmail.innerText = State.currentUser.email || '';
      if (sideAvatar) sideAvatar.innerText = initials;
      if (sideName) sideName.innerText = State.currentUser.name || 'Workspace';
      if (sideEmail) sideEmail.innerText = State.currentUser.email || 'Platform User';

      // Launch Guided Onboarding if newly registered
      if (!State.currentUser.onboarding_completed) {
        OnboardingWizard.open();
      }
    }

    // Normalize path for authenticated workspace
    const currentPath = (!path || path === 'landing' || path === 'login' || path === 'signup') ? 'dashboard' : path;

    if (!container) return;

    // Update active nav link
    const rootNav = currentPath.split('/')[0];
    document.querySelectorAll('.sidebar-nav-item').forEach(link => {
      const linkTarget = (link.getAttribute('href') || '').replace('#', '').split('/')[0];
      link.classList.toggle('active', linkTarget === rootNav);
    });

    // 1. Dashboard
    if (currentPath === 'dashboard') {
      DashboardView.render(container);
    }
    // 2. Invoices
    else if (currentPath === 'invoices') {
      InvoicesView.renderList(container);
    }
    else if (currentPath === 'invoices/new') {
      InvoiceFormView.render(container);
    }
    else if (currentPath.startsWith('invoices/') && currentPath.endsWith('/edit')) {
      const id = currentPath.split('/')[1];
      InvoiceFormView.render(container, id);
    }
    else if (currentPath.startsWith('invoices/') && currentPath.endsWith('/email')) {
      const id = currentPath.split('/')[1];
      EmailComposerView.render(container, id);
    }
    else if (currentPath.startsWith('invoices/')) {
      const id = currentPath.split('/')[1];
      InvoicesView.renderDetails(container, id);
    }
    // 3. Clients
    else if (currentPath === 'clients') {
      ClientsView.render(container);
    }
    // 4. Templates
    else if (currentPath === 'templates') {
      TemplatesView.render(container);
    }
    else if (currentPath === 'templates/designer') {
      DesignerView.render(container);
    }
    else if (currentPath.startsWith('templates/designer/')) {
      const id = currentPath.split('/')[2];
      DesignerView.render(container, id);
    }
    else if (currentPath === 'templates/pdf-upload') {
      PdfUploadView.render(container);
    }
    // 5. Mail & Replies
    else if (currentPath === 'mail') {
      MailView.render(container);
    }
    // 6. Referrals
    else if (currentPath === 'referrals') {
      ReferralsView.render(container);
    }
    // 7. Settings
    else if (currentPath === 'settings') {
      const params = new URLSearchParams(queryPart || '');
      const tab = params.get('tab') || 'companies';
      SettingsView.render(container, tab);
    }
    // Fallback
    else {
      DashboardView.render(container);
    }
  }
};

window.Router = Router;
