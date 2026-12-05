/**
 * New User Onboarding Wizard for AutoInvoice Pro
 * 5-Step guided setup: Company Profile -> Currency & Numbering -> Template -> Optional Email -> Dashboard.
 */
const OnboardingWizard = {
  currentStep: 1,
  companyData: {
    name: '',
    currency: 'USD',
    invoice_prefix: 'INV-',
    address: '',
    email: '',
    phone: '',
    website: '',
    bank_name: '',
    account_number: '',
    payment_terms: 'Net 14'
  },

  open() {
    this.currentStep = 1;
    this.companyData = {
      name: '',
      currency: 'USD',
      invoice_prefix: 'INV-',
      address: '',
      email: '',
      phone: '',
      website: '',
      bank_name: '',
      account_number: '',
      payment_terms: 'Net 14'
    };
    let modal = document.getElementById('onboardingModalRoot');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'onboardingModalRoot';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
    }
    modal.style.display = 'flex';
    this.renderStep(modal);
  },

  close() {
    const modal = document.getElementById('onboardingModalRoot');
    if (modal) modal.style.display = 'none';
  },

  renderStep(modal) {
    const totalSteps = 5;
    const progressPercent = Math.round((this.currentStep / totalSteps) * 100);

    modal.innerHTML = `
      <div class="modal-dialog modal-md onboarding-dialog">
        <!-- Wizard Header & Progress -->
        <div class="onboarding-header">
          <div class="flex-between">
            <span class="text-xs font-bold text-accent">STEP ${this.currentStep} OF ${totalSteps}</span>
            <span class="text-xs text-muted">${progressPercent}% Completed</span>
          </div>
          <div class="onboarding-progress-track">
            <div class="onboarding-progress-fill" style="width: ${progressPercent}%;"></div>
          </div>
        </div>

        <div class="modal-body onboarding-body">
          ${this.getStepContent()}
        </div>

        <div class="modal-footer onboarding-footer">
          ${this.currentStep > 1 && this.currentStep < 5 ? `
            <button type="button" class="btn btn-ghost btn-sm" id="btnOnboardBack">&larr; Previous</button>
          ` : ''}
          <div class="flex-end gap-2 ml-auto">
            ${this.currentStep === 4 ? `
              <button type="button" class="btn btn-secondary btn-sm" id="btnOnboardSkip">Skip Email Setup</button>
            ` : ''}
            <button type="button" class="btn btn-primary btn-sm" id="btnOnboardNext">
              ${this.currentStep === 5 ? 'Enter Workspace &rarr;' : 'Continue &rarr;'}
            </button>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(modal);
  },

  getStepContent() {
    if (this.currentStep === 1) {
      return `
        <div class="text-center mb-4">
          <span class="onboarding-step-icon">🏢</span>
          <h2 class="onboarding-title">Let's set up your first company</h2>
          <p class="onboarding-desc">Enter your business or brand name. You can create additional companies anytime.</p>
        </div>
        <div class="form-group">
          <label>Legal Business or Trading Name *</label>
          <input type="text" id="obCompName" class="form-input form-input-lg" placeholder="e.g. Acme Digital Solutions Ltd" value="${this.companyData.name}" required />
        </div>
      `;
    }

    if (this.currentStep === 2) {
      return `
        <div class="text-center mb-4">
          <span class="onboarding-step-icon">📍</span>
          <h2 class="onboarding-title">Company Contact &amp; Details</h2>
          <p class="onboarding-desc">This information will appear in your invoice headers and footers.</p>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>Business Email</label>
            <input type="email" id="obEmail" class="form-input" placeholder="billing@company.com" value="${this.companyData.email}" />
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input type="text" id="obPhone" class="form-input" placeholder="+1 (555) 000-0000" value="${this.companyData.phone}" />
          </div>
        </div>
        <div class="form-group">
          <label>Registered Business Address</label>
          <textarea id="obAddress" class="form-input" rows="2" placeholder="Street Address, City, Country">${this.companyData.address}</textarea>
        </div>
      `;
    }

    if (this.currentStep === 3) {
      return `
        <div class="text-center mb-4">
          <span class="onboarding-step-icon">💱</span>
          <h2 class="onboarding-title">Currency &amp; Invoicing Prefix</h2>
          <p class="onboarding-desc">Define how your invoice numbers and currency symbols are formatted.</p>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>Primary Currency *</label>
            <select id="obCurrency" class="form-input">
              <option value="GBP" ${this.companyData.currency === 'GBP' ? 'selected' : ''}>GBP (£ - British Pound)</option>
              <option value="USD" ${this.companyData.currency === 'USD' ? 'selected' : ''}>USD ($ - US Dollar)</option>
              <option value="EUR" ${this.companyData.currency === 'EUR' ? 'selected' : ''}>EUR (€ - Euro)</option>
              <option value="PKR" ${this.companyData.currency === 'PKR' ? 'selected' : ''}>PKR (Rs - Pakistani Rupee)</option>
              <option value="CAD" ${this.companyData.currency === 'CAD' ? 'selected' : ''}>CAD (CA$ - Canadian Dollar)</option>
              <option value="AUD" ${this.companyData.currency === 'AUD' ? 'selected' : ''}>AUD (A$ - Australian Dollar)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Invoice Number Prefix</label>
            <input type="text" id="obPrefix" class="form-input" placeholder="INV-" value="${this.companyData.invoice_prefix}" />
          </div>
        </div>
        <div class="form-group">
          <label>Default Payment Terms</label>
          <select id="obTerms" class="form-input">
            <option value="Net 14" selected>Net 14 (14 Days)</option>
            <option value="Net 30">Net 30 (30 Days)</option>
            <option value="Net 7">Net 7 (7 Days)</option>
            <option value="Due on Receipt">Due on Receipt</option>
          </select>
        </div>
      `;
    }

    if (this.currentStep === 4) {
      return `
        <div class="text-center mb-4">
          <span class="onboarding-step-icon">✉️</span>
          <h2 class="onboarding-title">Outgoing Email Dispatch (Optional)</h2>
          <p class="onboarding-desc">Connect SMTP to send invoices directly from your email, or skip and set up later.</p>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>SMTP Host</label>
            <input type="text" id="obSmtpHost" class="form-input" placeholder="smtp.gmail.com" />
          </div>
          <div class="form-group">
            <label>Port</label>
            <input type="number" id="obSmtpPort" class="form-input" value="587" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>Username / Email</label>
            <input type="text" id="obSmtpUser" class="form-input" placeholder="billing@yourdomain.com" />
          </div>
          <div class="form-group">
            <label>Password / App Password</label>
            <input type="password" id="obSmtpPass" class="form-input" placeholder="••••••••" />
          </div>
        </div>
      `;
    }

    if (this.currentStep === 5) {
      return `
        <div class="text-center py-4">
          <span class="onboarding-success-check">✓</span>
          <h2 class="onboarding-title mt-3">You're All Set!</h2>
          <p class="onboarding-desc">Your company workspace for <strong>${this.companyData.name}</strong> is configured and ready to issue beautiful invoices.</p>
        </div>
      `;
    }
  },

  bindEvents(modal) {
    const nextBtn = modal.querySelector('#btnOnboardNext');
    const backBtn = modal.querySelector('#btnOnboardBack');
    const skipBtn = modal.querySelector('#btnOnboardSkip');

    backBtn?.addEventListener('click', () => {
      if (this.currentStep > 1) {
        this.currentStep--;
        this.renderStep(modal);
      }
    });

    skipBtn?.addEventListener('click', () => {
      this.currentStep = 5;
      this.renderStep(modal);
    });

    nextBtn?.addEventListener('click', async () => {
      // Step 1 Validation
      if (this.currentStep === 1) {
        const nameVal = modal.querySelector('#obCompName')?.value.trim();
        if (!nameVal) {
          State.notify('Please enter your company or brand name', 'error');
          return;
        }
        this.companyData.name = nameVal;
        this.currentStep = 2;
        this.renderStep(modal);
        return;
      }

      // Step 2 Save
      if (this.currentStep === 2) {
        this.companyData.email = modal.querySelector('#obEmail')?.value.trim() || '';
        this.companyData.phone = modal.querySelector('#obPhone')?.value.trim() || '';
        this.companyData.address = modal.querySelector('#obAddress')?.value.trim() || '';
        this.currentStep = 3;
        this.renderStep(modal);
        return;
      }

      // Step 3 Save & Create Company in Database
      if (this.currentStep === 3) {
        this.companyData.currency = modal.querySelector('#obCurrency')?.value || 'USD';
        this.companyData.invoice_prefix = modal.querySelector('#obPrefix')?.value.trim() || 'INV-';
        this.companyData.payment_terms = modal.querySelector('#obTerms')?.value || 'Net 14';

        nextBtn.disabled = true;
        nextBtn.innerText = 'Creating company profile...';

        try {
          const compRes = await API.createCompany(this.companyData);
          if (compRes.success && compRes.data) {
            State.setCurrentCompany(compRes.data.id);
          }
          this.currentStep = 4;
          this.renderStep(modal);
        } catch (err) {
          State.notify(`Error creating company: ${err.message}`, 'error');
          nextBtn.disabled = false;
          nextBtn.innerText = 'Continue →';
        }
        return;
      }

      // Step 4 Optional Email
      if (this.currentStep === 4) {
        const host = modal.querySelector('#obSmtpHost')?.value.trim();
        const user = modal.querySelector('#obSmtpUser')?.value.trim();
        const pass = modal.querySelector('#obSmtpPass')?.value;
        const port = modal.querySelector('#obSmtpPort')?.value || 587;

        if (host && user && pass) {
          try {
            await API.saveEmailAccount({
              company_id: State.currentCompanyId,
              provider: 'smtp',
              host,
              port: parseInt(port, 10),
              username: user,
              password: pass,
              from_email: user,
              from_name: this.companyData.name
            });
          } catch (e) {
            console.warn('Email account setup skipped:', e);
          }
        }
        this.currentStep = 5;
        this.renderStep(modal);
        return;
      }

      // Step 5 Complete & Enter Workspace
      if (this.currentStep === 5) {
        try {
          await API.completeOnboarding();
        } catch (e) {}
        this.close();
        await State.init();
        window.location.hash = '#dashboard';
        window.location.reload();
      }
    });
  }
};

window.OnboardingWizard = OnboardingWizard;
