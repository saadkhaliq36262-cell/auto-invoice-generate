/**
 * Public Landing Page View for AutoInvoice Pro
 * Minimalist, elegant public landing page with Invco-inspired aesthetics,
 * realistic invoice hero preview, feature showcases, pricing, and FAQ.
 */
const LandingView = {
  render(container) {
    container.innerHTML = `
      <div class="landing-page">
        
        <!-- Top Navbar -->
        <header class="landing-nav">
          <div class="landing-nav-container">
            <a href="#landing" class="landing-brand">
              <span class="landing-brand-icon">⚡</span>
              <span class="landing-brand-text">AutoInvoice<span class="text-accent">Pro</span></span>
            </a>

            <nav class="landing-nav-links">
              <a href="#how-it-works">How It Works</a>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
            </nav>

            <div class="landing-nav-actions">
              <button class="btn btn-ghost" id="btnLandingLogin">Log In</button>
              <button class="btn btn-primary" id="btnLandingStart">Start Invoicing &rarr;</button>
            </div>
          </div>
        </header>

        <!-- Hero Section -->
        <section class="landing-hero">
          <div class="landing-container hero-grid">
            
            <div class="hero-content">
              <div class="hero-badge">
                <span class="hero-badge-dot"></span>
                <span>The Modern Multi-Company Invoicing Platform</span>
              </div>
              <h1 class="hero-title">
                Professional Invoicing for Every Company You Run.
              </h1>
              <p class="hero-subtitle">
                Create branded invoices, manage multiple companies, send invoices from your own email addresses, and manage everything from one workspace.
              </p>
              
              <div class="hero-cta-group">
                <button class="btn btn-primary btn-lg" id="btnHeroSignup">Start Invoicing Free</button>
                <button class="btn btn-secondary btn-lg" id="btnHeroLogin">Log In to Workspace</button>
              </div>

              <div class="hero-trust-row">
                <div class="trust-item"><span>✓</span> Multi-Company Isolation</div>
                <div class="trust-item"><span>✓</span> Drag &amp; Drop Designer</div>
                <div class="trust-item"><span>✓</span> Claude MCP Integration</div>
              </div>
            </div>

            <!-- Hero Right: Realistic Invoice Preview -->
            <div class="hero-preview-col">
              <div class="hero-invoice-card">
                <div class="preview-card-header">
                  <div>
                    <div class="preview-comp-name">Saad Solutions Ltd</div>
                    <div class="preview-comp-sub">123 Studio Lane, London • UK</div>
                  </div>
                  <div class="preview-inv-badge">
                    <span class="status-pill status-paid">Paid</span>
                    <div class="preview-inv-num">INV-0042</div>
                  </div>
                </div>

                <div class="preview-card-billto">
                  <div class="text-xs text-muted">BILLED TO</div>
                  <strong>Apex Digital Media Ltd</strong>
                  <div class="text-xs text-muted">finance@apexdigital.com • Manchester, UK</div>
                </div>

                <div class="preview-card-table">
                  <div class="preview-table-head">
                    <span>Description</span>
                    <span class="text-center">Qty</span>
                    <span class="text-right">Amount</span>
                  </div>
                  <div class="preview-table-row">
                    <span>Full-Stack SaaS Architecture &amp; API</span>
                    <span class="text-center">1</span>
                    <span class="text-right">£2,400.00</span>
                  </div>
                  <div class="preview-table-row">
                    <span>Custom Visual Canvas Designer</span>
                    <span class="text-center">1</span>
                    <span class="text-right">£1,250.00</span>
                  </div>
                  <div class="preview-table-row">
                    <span>Cloud Deployment &amp; SMTP Engine</span>
                    <span class="text-center">1</span>
                    <span class="text-right">£650.00</span>
                  </div>
                </div>

                <div class="preview-card-footer">
                  <div class="preview-payment-info text-xs text-muted">
                    Bank: Barclays Bank PLC<br/>
                    IBAN: GB29 BARK 6016 1331 9268 19
                  </div>
                  <div class="preview-totals-box">
                    <div class="preview-total-row"><span>Subtotal:</span> <strong>£4,300.00</strong></div>
                    <div class="preview-total-row"><span>VAT (20%):</span> <strong>£860.00</strong></div>
                    <div class="preview-total-row grand"><span>Total:</span> <strong class="text-accent">£5,160.00</strong></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <!-- Social Proof / Logos -->
        <section class="landing-logos">
          <div class="landing-container text-center">
            <p class="logos-caption">POWERING INDEPENDENT BUSINESSES, FREELANCERS &amp; TECH STUDIOS WORLDWIDE</p>
            <div class="logos-strip">
              <span class="logo-item">Saad Solutions</span>
              <span class="logo-item">Nexa Digital</span>
              <span class="logo-item">Vortex E-Com</span>
              <span class="logo-item">E-Commerce Integration</span>
              <span class="logo-item">Dasiram Sweets</span>
            </div>
          </div>
        </section>

        <!-- Features Section -->
        <section class="landing-section" id="features">
          <div class="landing-container">
            <div class="section-header text-center">
              <span class="section-tag">BUILT FOR SCALE</span>
              <h2 class="section-title">Everything you need to run invoicing across multiple businesses</h2>
              <p class="section-subtitle">No complicated accounting bloat. Just fast, professional, beautifully branded invoicing.</p>
            </div>

            <div class="features-grid">
              
              <div class="feature-card">
                <div class="feature-icon">🏢</div>
                <h3>Multiple Companies</h3>
                <p>Run distinct legal entities from a single account. Each company retains separate logos, currencies, numbering prefixes, banking remittance, and clients.</p>
              </div>

              <div class="feature-card">
                <div class="feature-icon">🎨</div>
                <h3>Drag-and-Drop Designer</h3>
                <p>Design bespoke invoice templates visually on a responsive A4 canvas. Position text, tables, totals, logos, and custom notes with zero coding required.</p>
              </div>

              <div class="feature-card">
                <div class="feature-icon">📄</div>
                <h3>PDF Upload &amp; Reusable Templates</h3>
                <p>Already have an official corporate PDF letterhead? Upload it and map dynamic customer and line-item coordinates seamlessly.</p>
              </div>

              <div class="feature-card">
                <div class="feature-icon">✉️</div>
                <h3>Email Sending &amp; Reply Sync</h3>
                <p>Dispatch invoices directly using your own SMTP (Gmail, Google Workspace, Hostinger, Custom SMTP) and synchronize client replies via IMAP.</p>
              </div>

              <div class="feature-card">
                <div class="feature-icon">⏰</div>
                <h3>Scheduled Invoices</h3>
                <p>Queue invoices for automated future delivery. Our background cron scheduler dispatches emails at the exact time you define.</p>
              </div>

              <div class="feature-card">
                <div class="feature-icon">💳</div>
                <h3>Payment Tracking &amp; Partials</h3>
                <p>Record manual and partial settlements. AutoInvoice Pro tracks outstanding balances, updates ledgers, and manages status transitions.</p>
              </div>

              <div class="feature-card">
                <div class="feature-icon">📡</div>
                <h3>Claude &amp; Cursor MCP Protocol</h3>
                <p>Full 35-tool Model Context Protocol (MCP) server running on HTTP streamable transport. Connect Claude Desktop, Windsurf, or Cursor directly.</p>
              </div>

              <div class="feature-card">
                <div class="feature-icon">⚡</div>
                <h3>Smart Text Parser</h3>
                <p>Paste messy bullet points, email snippets, or chat orders to automatically parse customer details, items, tax, and totals in one click.</p>
              </div>

            </div>
          </div>
        </section>

        <!-- How It Works Section -->
        <section class="landing-section bg-subtle" id="how-it-works">
          <div class="landing-container">
            <div class="section-header text-center">
              <span class="section-tag">EFFORTLESS WORKFLOW</span>
              <h2 class="section-title">How AutoInvoice Pro Works</h2>
              <p class="section-subtitle">From sign-up to your first paid invoice in less than 2 minutes.</p>
            </div>

            <div class="steps-grid">
              <div class="step-card">
                <div class="step-number">1</div>
                <h4>Create Your Companies</h4>
                <p>Set up one or multiple companies with independent currencies, bank accounts, and invoice prefixes.</p>
              </div>
              <div class="step-card">
                <div class="step-number">2</div>
                <h4>Customize Your Template</h4>
                <p>Use our visual canvas designer or choose a clean preset to align with your corporate branding.</p>
              </div>
              <div class="step-card">
                <div class="step-number">3</div>
                <h4>Generate &amp; Dispatch</h4>
                <p>Create invoices via visual form or raw text parser. Download high-resolution A4 PDFs or email clients instantly.</p>
              </div>
              <div class="step-card">
                <div class="step-number">4</div>
                <h4>Track &amp; Get Paid</h4>
                <p>Record payments, track overdue balances, and sync incoming client responses in real time.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Pricing Section -->
        <section class="landing-section" id="pricing">
          <div class="landing-container">
            <div class="section-header text-center">
              <span class="section-tag">SIMPLE PRICING</span>
              <h2 class="section-title">Simple, transparent plans for every stage</h2>
              <p class="section-subtitle">No hidden charges or percentage cuts from your invoice revenue.</p>
            </div>

            <div class="pricing-grid">
              
              <div class="pricing-card">
                <div class="pricing-header">
                  <h3>Free Starter</h3>
                  <p class="text-sm text-muted">Perfect for solo freelancers testing the waters.</p>
                  <div class="pricing-amount"><span>$0</span> <small>/ forever</small></div>
                </div>
                <ul class="pricing-features">
                  <li><span>✓</span> Up to 2 Company Profiles</li>
                  <li><span>✓</span> Full Visual Canvas Designer</li>
                  <li><span>✓</span> High-Resolution A4 PDF Generation</li>
                  <li><span>✓</span> Smart Raw Text Parser</li>
                  <li><span>✓</span> Client Directory &amp; Ledger</li>
                </ul>
                <button class="btn btn-secondary btn-block mt-4 btn-signup-trigger">Get Started Free</button>
              </div>

              <div class="pricing-card popular">
                <div class="popular-tag">MOST POPULAR</div>
                <div class="pricing-header">
                  <h3>Enterprise SaaS Pro</h3>
                  <p class="text-sm text-muted">For growing agencies, studios &amp; multi-business owners.</p>
                  <div class="pricing-amount"><span>$19</span> <small>/ month</small></div>
                </div>
                <ul class="pricing-features">
                  <li><span>✓</span> <strong>Unlimited</strong> Independent Companies</li>
                  <li><span>✓</span> Custom SMTP &amp; IMAP Reply Sync</li>
                  <li><span>✓</span> Automated Scheduled Cron Invoices</li>
                  <li><span>✓</span> Unlimited Visual Canvas Templates</li>
                  <li><span>✓</span> Model Context Protocol (MCP) 35 Tools</li>
                  <li><span>✓</span> Priority Customer Support</li>
                </ul>
                <button class="btn btn-primary btn-block mt-4 btn-signup-trigger">Start Free Trial &rarr;</button>
              </div>

            </div>
          </div>
        </section>

        <!-- FAQ Section -->
        <section class="landing-section bg-subtle" id="faq">
          <div class="landing-container" style="max-width: 800px;">
            <div class="section-header text-center">
              <span class="section-tag">FREQUENTLY ASKED QUESTIONS</span>
              <h2 class="section-title">Got questions? We have answers.</h2>
            </div>

            <div class="faq-list">
              <div class="faq-item">
                <div class="faq-question">Can I really manage multiple companies from one account?</div>
                <div class="faq-answer">Yes! You can create and switch between unlimited companies. Each company has completely isolated currencies, invoice sequences, banking information, templates, clients, and emails.</div>
              </div>

              <div class="faq-item">
                <div class="faq-question">Can I send invoices using my own business email?</div>
                <div class="faq-answer">Absolutely. Under Settings &gt; Mail, you can connect your Google Workspace, Gmail, Hostinger, or custom SMTP server to send invoices from your own verified business address.</div>
              </div>

              <div class="faq-item">
                <div class="faq-question">How does the Claude / Cursor MCP Server work?</div>
                <div class="faq-answer">AutoInvoice Pro provides a streamable HTTP Model Context Protocol (MCP) endpoint at <code>/mcp</code> with 35 tools. AI agents like Cursor or Claude Desktop can manage your companies, create invoices, query revenue, and send emails via natural language.</div>
              </div>

              <div class="faq-item">
                <div class="faq-question">Is my financial data stored privately?</div>
                <div class="faq-answer">Yes. All records are stored securely in your private SQLite relational database with database-level account isolation.</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Landing Footer -->
        <footer class="landing-footer">
          <div class="landing-container flex-between">
            <div class="footer-left">
              <div class="landing-brand">
                <span class="landing-brand-icon">⚡</span>
                <span class="landing-brand-text">AutoInvoice Pro</span>
              </div>
              <p class="text-xs text-muted mt-1">&copy; 2026 AutoInvoice Pro. All rights reserved.</p>
            </div>
            <div class="footer-links">
              <a href="#how-it-works">How It Works</a>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
            </div>
          </div>
        </footer>

      </div>
    `;

    this.bindEvents(container);
  },

  bindEvents(container) {
    const openSignup = () => AuthModal.open('signup');
    const openLogin = () => AuthModal.open('login');

    container.querySelector('#btnLandingLogin')?.addEventListener('click', openLogin);
    container.querySelector('#btnLandingStart')?.addEventListener('click', openSignup);
    container.querySelector('#btnHeroSignup')?.addEventListener('click', openSignup);
    container.querySelector('#btnHeroLogin')?.addEventListener('click', openLogin);

    container.querySelectorAll('.btn-signup-trigger').forEach(btn => {
      btn.addEventListener('click', openSignup);
    });

    // FAQ Accordion
    container.querySelectorAll('.faq-item').forEach(item => {
      const q = item.querySelector('.faq-question');
      q.addEventListener('click', () => {
        item.classList.toggle('open');
      });
    });
  }
};

window.LandingView = LandingView;
