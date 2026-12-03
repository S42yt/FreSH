<script lang="ts">
  import { page } from '$app/state';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  let open = $state(false);

  $effect(() => {
    page.url.pathname;
    open = false;
  });
</script>

<svelte:head>
  <title>{data.title} - FreSH</title>
</svelte:head>

<div class="layout">
  <aside>
    <button class="toggle" onclick={() => (open = !open)} aria-expanded={open}>{open ? 'Close' : 'Menu'}</button>
    <nav class:open>
      <a class="top" class:current={page.url.pathname === '/docs'} href="/docs">Overview</a>
      {#each data.navigation as group (group.title)}
        <h4>{group.title}</h4>
        <ul>
          {#each group.links as link (link.route)}
            <li><a class:current={page.url.pathname === link.route} href={link.route}>{link.title}</a></li>
          {/each}
        </ul>
      {/each}
    </nav>
  </aside>

  <article class="prose">
    {@html data.html}
    <p class="edit"><a href="https://github.com/S42yt/FreSH/blob/master/{data.source}">Edit this page on GitHub</a></p>
  </article>
</div>

<style>
  .layout {
    max-width: 76rem;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 56px;
  }

  aside {
    position: sticky;
    top: 60px;
    align-self: start;
    max-height: calc(100vh - 60px);
    overflow-y: auto;
    padding: 36px 0 32px;
    font-size: 0.92rem;
  }

  .toggle {
    display: none;
  }

  h4 {
    margin: 22px 0 6px;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--faint);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  nav a {
    display: block;
    padding: 3px 0 3px 12px;
    border-left: 2px solid var(--rule);
    color: var(--muted);
    text-decoration: none;
    line-height: 1.45;
  }

  nav a.top {
    border-left: 0;
    padding-left: 0;
  }

  nav a:hover {
    color: var(--ink);
  }

  nav a.current {
    color: var(--ink);
    font-weight: 500;
    border-left-color: var(--accent);
  }

  article {
    max-width: 46rem;
    padding: 40px 0 0;
  }

  .edit {
    margin-top: 48px;
    font-size: 0.9rem;
    color: var(--faint);
  }

  @media (max-width: 860px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }

    aside {
      position: static;
      max-height: none;
      padding: 16px 0 0;
    }

    .toggle {
      display: block;
      padding: 6px 12px;
      border: 1px solid var(--rule);
      border-radius: 6px;
      background: none;
      color: var(--ink);
      font: inherit;
      cursor: pointer;
    }

    nav {
      display: none;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--rule);
    }

    nav.open {
      display: block;
    }

    article {
      padding-top: 24px;
    }
  }

  @media (max-width: 600px) {
    .layout {
      padding: 0 16px;
    }
  }
</style>
