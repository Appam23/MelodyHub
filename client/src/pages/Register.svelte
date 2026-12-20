<script>
  import '../styles/register.css';
  import { authClient } from '../lib/auth-client.js';

  let isSubmitting = $state(false);
  let feedback = $state('');
  let isSuccess = $state(false);

  let showPassword = $state(false);
  let showConfirmPassword = $state(false);

  let password = $state('');
  let confirmPassword = $state('');

  let passwordError = $derived(
    confirmPassword.length > 0 &&
    password !== confirmPassword
    
  );

  async function handleRegister(event) {
  event.preventDefault();

  if (isSubmitting) return;

  feedback = '';
  isSuccess = false;

  if (password !== confirmPassword) {
    feedback = 'Passwords do not match.';
    return;
  }

  isSubmitting = true;

  const form = event.currentTarget;
  const formData = new FormData(form);

  try {
    const { data, error } = await authClient.signUp.email({
      name: formData.get('name'),
      email: formData.get('email'),
      password: password
    });

    if (error) {
      feedback = error.message || 'Registration failed.';
      return;
    }

    isSuccess = true;
    feedback = 'Account created successfully!';

    form.reset();
    password = '';
    confirmPassword = '';

    window.location.hash = '#/dashboard';
    
  } catch (error) {
    feedback = 'Unable to connect. Please try again.';
  } finally {
    isSubmitting = false;
  }
}
</script>

<section class="register-section">

  <!-- Left Section -->

  <div class="register-visual">

    <img
      src="/register.png"
      alt="Musical instruments and music education"
    />

    <h2>Begin Your Musical Journey</h2>

    <p>
      Discover your passion, develop your skills,
      and make music with confidence.
    </p>

    <ul class="register-benefits">
      <li>✓ Explore music courses</li>
      <li>✓ Learn at your own pace</li>
      <li>✓ Track your musical progress</li>
    </ul>

  </div>

  <!-- Right Section -->

  <div class="register-content">

    <div class="register-form-card">

      <span class="register-label">
        JOIN MELODYHUB
      </span>

      <h1>Create Account</h1>

      <p class="register-description">
        Start your musical journey today.
      </p>

      <form onsubmit={handleRegister}>

        <!-- Full Name -->

        <div class="register-form-group">

          <label for="register-name">Full Name</label>

          <input
            id="register-name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            autocomplete="name"
            required
          />

        </div>

        <!-- Email -->

        <div class="register-form-group">

          <label for="register-email">
            Email Address
          </label>

          <input
            id="register-email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autocomplete="email"
            required
          />

        </div>

        <!-- Password -->

      <div class="register-form-group">

        <label for="register-password">
          Password
        </label>

        <div class="register-password-wrapper">

          <input
            id="register-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            bind:value={password}
            placeholder="Create a password"
            autocomplete="new-password"
            minlength="8"
            required
          />

          <button
            type="button"
            class="register-password-toggle"
            onclick={() => showPassword = !showPassword}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>

        </div>

        <small class="password-hint">
          Password must contain at least 8 characters.
        </small>

      </div>

        <!-- Confirm Password -->

        <div class="register-form-group">

          <label for="confirm-password">
            Confirm Password
          </label>

          <div class="register-password-wrapper">

            <input
              id="confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              bind:value={confirmPassword}
              placeholder="Confirm your password"
              autocomplete="new-password"
              aria-invalid={passwordError}
              aria-describedby={passwordError
                ? 'password-error'
                : undefined}
              required
            />

            <!-- Submit Button -->

      <button
        type="submit"
        class="register-submit"
        disabled={passwordError || isSubmitting}
      >
        {isSubmitting ? 'Creating Account...' : 'Create Account →'}
      </button>

      <!-- Registration Feedback -->

      {#if feedback}
        <p
          class="register-feedback"
          class:success={isSuccess}
          class:error={!isSuccess}
          role="status"
        >
          {feedback}
        </p>
      {/if}

          </div>

          {#if passwordError}
            <small
              class="password-error"
              id="password-error"
              aria-live="polite"
            >
              Passwords do not match.
            </small>
          {/if}

        </div>

        <!-- Terms and Conditions -->

        <div class="register-terms">

          <input
            id="accept-terms"
            type="checkbox"
            name="acceptTerms"
            required
          />

          <label for="accept-terms">
            I agree to the
            <a href="#/terms">Terms & Conditions</a>
            and
            <a href="#/privacy">Privacy Policy</a>.
          </label>

        </div>

        <!-- Submit Button -->

        <button
          type="submit"
          class="register-submit"
          disabled={passwordError}
        >
          Create Account →
        </button>

      </form>

      <div class="register-divider"></div>

      <p class="register-login-link">
        Already have an account?
        <a href="#/login">Sign In</a>
      </p>

    </div>

  </div>

</section>