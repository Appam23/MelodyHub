<script>
  import { authClient } from '../lib/auth-client.js';

  const session = authClient.useSession();

  import '../styles/header.css';

  let menuOpen = $state(false);

  function closeMenu() {
    menuOpen = false;
  }

  async function handleLogout() {
  try {
    const { error } = await authClient.signOut();

    if (error) {
      alert(error.message || 'Unable to sign out.');
      return;
    }

    closeMenu();

    window.location.hash = '#/login';

  } catch (error) {
    alert('Unable to sign out. Please try again.');
  }
}

</script>

<header class="header">

  <a href="#/" class="logo" onclick={closeMenu}>
    <img src="/logo.png" alt="" class="logo-img" />
    <span>MelodyHub</span>
  </a>

  <button
    class="menu-toggle"
    onclick={() => menuOpen = !menuOpen}
    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
    aria-expanded={menuOpen}
    aria-controls="main-nav"
  >
    {menuOpen ? '✕' : '☰'}
  </button>

  <nav
    id="main-nav"
    class:open={menuOpen}
    aria-label="Main navigation"
  >
    <a href="#/home" onclick={closeMenu}>Home</a>

    <a href="#/courses" onclick={closeMenu}>Courses</a>

    <a href="#/about" onclick={closeMenu}>About</a>

    <a href="#/contact" onclick={closeMenu}>Contact</a>

      {#if $session.isPending}

    <span class="session-loading">Loading...</span>

  {:else if $session.data?.user}

    <a href="#/dashboard" onclick={closeMenu}>
      Dashboard
    </a>

    <button
      type="button"
      class="logout-btn"
      onclick={handleLogout}
    >
      Logout
    </button>

  {:else}

    <a href="#/login" onclick={closeMenu}>
      Login
    </a>

    <a
      href="#/register"
      class="register-btn"
      onclick={closeMenu}
    >
      Get Started
    </a>

  {/if}
    <a
      href="#/register"
      class="register-btn"
      onclick={closeMenu}
    >
      Get Started
    </a>
  </nav>

</header>