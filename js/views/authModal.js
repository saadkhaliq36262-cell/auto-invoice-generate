/**
 * Authentication Modal Controller for AutoInvoice Pro
 * Handles Sign Up, Log In, Forgot Password, and Reset Password in a clean Invco-style modal.
 */
const AuthModal = {
  currentTab: 'login', // 'login', 'signup', 'forgot', 'reset'

  open(tab = 'login') {
    this.currentTab = tab;
    let modal = document.getElementById('authModalRoot');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'authModalRoot';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
    }
    this.renderModal(modal);
    modal.style.display = 'flex';
  },

  close() {
    const modal = document.getElementById('authModalRoot');
    if (modal) modal.style.display = 'none';
  },

  renderModal(modal) {
    modal.innerHTML = `
      <div class="modal-dialog modal-sm auth-dialog">
        <div class="auth-modal-header">
          <div class="landing-brand text-center">
            <span class="landing-brand-icon">⚡</span>
            <span class="landing-brand-text">AutoInvoice Pro</span>
          </div>
          <button class="modal-close" onclick="AuthModal.close()">&times;</button>
        </div>

        <div class="auth-tabs-bar">
          <button class="auth-tab ${this.currentTab === 'login' ? 'active' : ''}" data-tab="login">Log In</button>
          <button class="auth-tab ${this.currentTab === 'signup' ? 'active' : ''}" data-tab="signup">Sign Up</button>
        </div>

        <div class="auth-modal-body">
          <div id="authInlineError" class="alert alert-error" style="display: none; margin-bottom: 12px; padding: 10px 12px; border-radius: 8px; background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; font-size: 13px;"></div>
          ${this.renderForm()}
        </div>
      </div>
    `;

    this.bindEvents(modal);
  },

  renderForm() {
    if (this.currentTab === 'login') {
      return `
        <form id="authLoginForm">
          <div class="form-group">
            <label>Work Email Address *</label>
            <input type="email" name="email" class="form-input" placeholder="name@company.com" required autocomplete="email" />
          </div>
          <div class="form-group">
            <div class="flex-between">
              <label>Password *</label>
              <a href="javascript:void(0)" class="text-xs text-muted" id="btnGoForgot">Forgot password?</a>
            </div>
            <input type="password" name="password" class="form-input" placeholder="••••••••" required autocomplete="current-password" />
          </div>
          <button type="submit" class="btn btn-primary btn-block mt-3" id="btnLoginSubmit">
            Log In to Workspace &rarr;
          </button>
          <p class="text-xs text-center text-muted mt-3">
            Demo account: <code>saad.digiaura360@gmail.com</code> / <code>password123</code>
          </p>
        </form>
      `;
    }

    if (this.currentTab === 'signup') {
      return `
        <form id="authSignupForm">
          <div class="form-group">
            <label>Your Full Name *</label>
            <input type="text" name="name" class="form-input" placeholder="e.g. Alex Vance" required autocomplete="name" />
          </div>
          <div class="form-group">
            <label>Work Email Address *</label>
            <input type="email" name="email" class="form-input" placeholder="alex@company.com" required autocomplete="email" />
          </div>
          <div class="form-group">
            <label>Choose a Secure Password *</label>
            <input type="password" name="password" class="form-input" placeholder="Minimum 6 characters" minlength="6" required autocomplete="new-password" />
          </div>
          <button type="submit" class="btn btn-primary btn-block mt-3" id="btnSignupSubmit">
            Create Free Account &rarr;
          </button>
          <p class="text-xs text-center text-muted mt-3">
            By signing up you agree to our Terms of Service &amp; Privacy Policy.
          </p>
        </form>
      `;
    }

    if (this.currentTab === 'forgot') {
      return `
        <form id="authForgotForm">
          <div class="text-sm text-muted mb-3">
            Enter your email address and we'll generate a secure password recovery link for you.
          </div>
          <div class="form-group">
            <label>Account Email *</label>
            <input type="email" name="email" class="form-input" placeholder="name@company.com" required />
          </div>
          <button type="submit" class="btn btn-primary btn-block mt-3">Send Reset Link</button>
          <div class="text-center mt-3">
            <a href="javascript:void(0)" class="text-xs text-muted" id="btnBackToLogin">&larr; Back to Log In</a>
          </div>
        </form>
      `;
    }

    if (this.currentTab === 'reset') {
      return `
        <form id="authResetForm">
          <div class="form-group">
            <label>Reset Token *</label>
            <input type="text" name="token" id="resetTokenInput" class="form-input" placeholder="Paste token here" required />
          </div>
          <div class="form-group">
            <label>New Password *</label>
            <input type="password" name="new_password" class="form-input" placeholder="Minimum 6 characters" minlength="6" required />
          </div>
          <button type="submit" class="btn btn-primary btn-block mt-3">Update Password</button>
        </form>
      `;
    }
  },

  showError(modal, message) {
    const errBox = modal.querySelector('#authInlineError');
    if (errBox) {
      errBox.textContent = message;
      errBox.style.display = 'block';
    }
    State.notify(message, 'error');
  },

  bindEvents(modal) {
    modal.querySelectorAll('.auth-tab').forEach(tab => {
      tab.onclick = () => {
        this.currentTab = tab.getAttribute('data-tab');
        this.renderModal(modal);
      };
    });

    modal.querySelector('#btnGoForgot')?.addEventListener('click', () => {
      this.currentTab = 'forgot';
      this.renderModal(modal);
    });

    modal.querySelector('#btnBackToLogin')?.addEventListener('click', () => {
      this.currentTab = 'login';
      this.renderModal(modal);
    });

    // Login Form Submit
    const loginForm = modal.querySelector('#authLoginForm');
    if (loginForm) {
      loginForm.onsubmit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(loginForm).entries());
        const submitBtn = loginForm.querySelector('#btnLoginSubmit');
        submitBtn.disabled = true;
        submitBtn.innerText = 'Verifying credentials...';

        try {
          const res = await API.login(data);
          State.setAuth(res.data.user, res.data.token);
          State.notify(`Welcome back, ${res.data.user.name}!`, 'success');
          this.close();

          // Refresh state and navigate
          await State.init();
          CompanySelector.render();
          
          if (!res.data.user.onboarding_completed) {
            OnboardingWizard.open();
          } else {
            window.location.hash = '#dashboard';
            window.location.reload();
          }
        } catch (err) {
          this.showError(modal, err.message);
          submitBtn.disabled = false;
          submitBtn.innerText = 'Log In to Workspace →';
        }
      };
    }

    // Signup Form Submit
    const signupForm = modal.querySelector('#authSignupForm');
    if (signupForm) {
      signupForm.onsubmit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(signupForm).entries());
        const submitBtn = signupForm.querySelector('#btnSignupSubmit');
        submitBtn.disabled = true;
        submitBtn.innerText = 'Creating account...';

        try {
          const res = await API.signup(data);
          State.setAuth(res.data.user, res.data.token);
          State.notify('Account created successfully!', 'success');
          this.close();

          // Refresh state, transition to workspace, and open guided onboarding
          await State.init();
          CompanySelector.render();
          Router.handleRoute();
          OnboardingWizard.open();
        } catch (err) {
          this.showError(modal, err.message);
          submitBtn.disabled = false;
          submitBtn.innerText = 'Create Free Account →';
        }
      };
    }

    // Forgot Password Form Submit
    const forgotForm = modal.querySelector('#authForgotForm');
    if (forgotForm) {
      forgotForm.onsubmit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(forgotForm).entries());
        try {
          const res = await API.forgotPassword(data.email);
          State.notify(res.message || 'Reset link prepared!', 'success');
          if (res.reset_token) {
            this.currentTab = 'reset';
            this.renderModal(modal);
            const tokenInput = modal.querySelector('#resetTokenInput');
            if (tokenInput) tokenInput.value = res.reset_token;
          }
        } catch (err) {
          State.notify(err.message, 'error');
        }
      };
    }

    // Reset Password Form Submit
    const resetForm = modal.querySelector('#authResetForm');
    if (resetForm) {
      resetForm.onsubmit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(resetForm).entries());
        try {
          const res = await API.resetPassword(data);
          State.notify(res.message || 'Password reset successful!', 'success');
          this.currentTab = 'login';
          this.renderModal(modal);
        } catch (err) {
          State.notify(err.message, 'error');
        }
      };
    }
  }
};

window.AuthModal = AuthModal;
