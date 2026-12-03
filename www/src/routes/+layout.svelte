<script lang="ts">
  import '../app.css';
  import logo from '../../../assets/logo.svg';

  let { children } = $props();

  let theme = $state<'light' | 'dark'>('dark');

  $effect(() => {
    theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  });

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  }
</script>

<header>
  <div class="bar">
    <a class="brand" href="/">
      <img src={logo} alt="" width="26" height="26" />
      FreSH
    </a>
    <nav>
      <a href="/docs">Docs</a>
      <a href="/blog">Blog</a>
      <a href="https://github.com/S42yt/FreSH">GitHub</a>
      <button onclick={toggleTheme} aria-label="Switch to the {theme === 'dark' ? 'light' : 'dark'} theme">
        {#if theme === 'dark'}
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        {:else}
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
          </svg>
        {/if}
      </button>
    </nav>
  </div>
</header>

{@render children()}

<footer>
  <div class="bar">
    <span>FreSH is MIT licensed.</span>
    <a href="https://github.com/S42yt/FreSH">github.com/S42yt/FreSH</a>
  </div>
</footer>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: var(--bg);
    border-bottom: 1px solid var(--rule);
  }

  .bar {
    max-width: 76rem;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  header .bar {
    height: 60px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    font-size: 1.05rem;
    text-decoration: none;
  }

  nav {
    display: flex;
    align-items: center;
    gap: 24px;
    font-size: 0.95rem;
  }

  nav a {
    color: var(--muted);
    text-decoration: none;
  }

  nav a:hover {
    color: var(--ink);
  }

  button {
    display: grid;
    place-items: center;
    padding: 4px;
    border: 0;
    background: none;
    color: var(--muted);
    cursor: pointer;
  }

  button:hover {
    color: var(--ink);
  }

  footer {
    margin-top: 80px;
    border-top: 1px solid var(--rule);
    color: var(--faint);
    font-size: 0.9rem;
  }

  footer .bar {
    flex-wrap: wrap;
    padding-top: 24px;
    padding-bottom: 40px;
  }

  footer a {
    text-decoration: none;
  }

  footer a:hover {
    color: var(--ink);
  }

  @media (max-width: 600px) {
    .bar {
      padding: 0 16px;
    }

    nav {
      gap: 16px;
    }
  }
</style>
