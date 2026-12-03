<script lang="ts">
  import '../app.css';
  import logo from '#lib/logo.svg';

  let { children } = $props();

  const repo = 'https://github.com/S42yt/FreSH';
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
  <div class="wrap bar">
    <a class="brand" href="/">
      <img src={logo} alt="" width="24" height="24" />
      <span>FreSH</span>
    </a>
    <nav>
      <a href="{repo}/tree/master/docs">docs</a>
      <a href="{repo}/tree/master/blog">blog</a>
      <a href="{repo}/releases">releases</a>
      <a href="{repo}">github</a>
      <button class="theme" onclick={toggleTheme} aria-label="Switch to the {theme === 'dark' ? 'light' : 'dark'} theme">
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

<main>
  {@render children()}
</main>

<footer>
  <div class="wrap foot">
    <span>MIT licensed. Written in C.</span>
    <span><a href={repo}>S42yt/FreSH</a></span>
  </div>
</footer>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: color-mix(in srgb, var(--bg) 85%, transparent);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--rule);
  }

  .bar {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--mono);
    font-weight: 700;
    text-decoration: none;
  }

  nav {
    display: flex;
    align-items: center;
    gap: 20px;
    font-family: var(--mono);
    font-size: 0.88rem;
  }

  nav a {
    color: var(--muted);
    text-decoration: none;
  }

  nav a:hover {
    color: var(--accent-ink);
  }

  .theme {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 1px solid var(--rule);
    border-radius: 8px;
    background: none;
    color: var(--muted);
    cursor: pointer;
  }

  .theme:hover {
    color: var(--ink);
  }

  @media (max-width: 600px) {
    nav {
      gap: 14px;
    }

    nav a:nth-child(2),
    nav a:nth-child(3) {
      display: none;
    }
  }

  footer {
    border-top: 1px solid var(--rule);
    margin-top: 96px;
  }

  .foot {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 24px;
    padding-bottom: 40px;
    font-family: var(--mono);
    font-size: 0.82rem;
    color: var(--faint);
  }

  .foot a:hover {
    color: var(--accent-ink);
  }
</style>
