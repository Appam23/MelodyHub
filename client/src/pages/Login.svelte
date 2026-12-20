<script>
  import '../styles/login.css';
  import { authClient } from '../lib/auth-client.js';

  let showPassword = $state(false);
  let isSubmitting = $state(false);
  let feedback = $state('');
  let isSuccess = $state(false);

  async function handleLogin(event) {
    event.preventDefault();

    if (isSubmitting) return;

    feedback = '';
    isSuccess = false;
    isSubmitting = true;

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const { data, error } = await authClient.signIn.email({
        email: formData.get('email'),
        password: formData.get('password'),
        rememberMe: formData.get('rememberMe') === 'on'
      });

      if (error) {
        feedback = error.message || 'Sign in failed.';
        return;
      }

      isSuccess = true;
      feedback = 'Successfully signed in!';

      form.reset();

      window.location.hash = '#/dashboard';

    } catch (error) {
      feedback = 'Unable to connect. Please try again.';
    } finally {
      isSubmitting = false;
    }
  }
</script>

<section class="login-section">

  <!-- Left Section -->
  <div class="login-visual">

    <img
      src="/login.png"
      alt="Musical instruments and music learning"
    />

    <h2>Your Musical Journey Continues</h2>

    <p>
      Learn, practice, and grow with MelodyHub.
      Discover the musician within you.
    </p>

  </div>

  <!-- Right Section -->
  <div class="login-content">

    <div class="login-form-card">

      <span class="login-label">WELCOME BACK</span>

      <h1>Sign In</h1>

      <p class="login-description">
        Continue your musical journey.
      </p>

      <form onsubmit={handleLogin}>

        <div class="login-form-group">

          <label for="login-email">Email Address</label>

          <input
            id="login-email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autocomplete="email"
            required
          />

        </div>

        <div class="login-form-group">

          <label for="login-password">Password</label>

          <div class="password-wrapper">

            <input
              id="login-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              autocomplete="current-password"
              required
            />

            <button
              type="button"
              class="password-toggle"
              onclick={() => showPassword = !showPassword}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>

          </div>

        </div>

        <div class="login-options">

          <label class="remember-me">
            <input type="checkbox" name="rememberMe" />
            Remember me
          </label>

          <a href="#/forgot-password">
            Forgot password?
          </a>

        </div>

        <button
          type="submit"
          class="login-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Signing In...' : 'Sign In →'}
        </button>
        {#if feedback}
          <p
            class="login-feedback"
            class:success={isSuccess}
            class:error={!isSuccess}
            role="status"
          >
            {feedback}
          </p>
        {/if}

      </form>

      <div class="login-divider"></div>

      <p class="register-link">
        Don't have an account?
        <a href="#/register">Create Account</a>
      </p>

    </div>

  </div>

</section>