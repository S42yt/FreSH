<script lang="ts">
  import screenshot from '../../../assets/FreSH_tui.png';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const installs = [
    ['Scoop', 'scoop bucket add fresh https://github.com/S42yt/FreSH\nscoop install fresh/fresh'],
    ['winget', 'winget install S42yt.FreSH'],
    ['macOS and Linux', 'sh -c "$(curl -fsSL https://raw.githubusercontent.com/S42yt/FreSH/master/install.sh)"']
  ];

  const shells = [
    ['FreSH', 'FreSH -c exit', '11.8 ms'],
    ['cmd', 'cmd /c exit', '12.9 ms'],
    ['Git Bash', 'bash -c exit', '236 ms'],
    ['PowerShell', 'pwsh -c exit', '570 ms']
  ];

  let posts = $derived(data.navigation.find((group) => group.title === 'Blog')?.links ?? []);
  let version = $state(__FRESH_VERSION__);
  let tab = $state(0);
  let copied = $state(false);

  $effect(() => {
    if (!/Win/.test(navigator.userAgent)) {
      tab = 2;
    }
    fetch('https://api.github.com/repos/S42yt/FreSH/releases/latest')
      .then((response) => (response.ok ? response.json() : null))
      .then((release) => {
        if (release?.tag_name) {
          version = release.tag_name.replace(/^v/, '');
        }
      })
      .catch(() => {});
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(installs[tab][1]);
      copied = true;
      setTimeout(() => (copied = false), 1500);
    } catch {}
  }

  function day(date: string): string {
    return new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
</script>

<svelte:head>
  <title>FreSH, bash scripts on Windows</title>
  <meta name="description" content="A shell that runs bash scripts on Windows, unchanged. No WSL, no MSYS2, no Git Bash. One executable, written in C." />
</svelte:head>

<main>
  <section class="hero">
    <h1>Your bash scripts, on Windows, unchanged.</h1>
    <p class="lead">
      FreSH is a shell written in C. No WSL, no MSYS2, no Git Bash: one small executable that starts quicker than
      <code>cmd</code>. It runs the same on macOS and Linux.
    </p>

    <div class="install">
      <div class="tabs">
        {#each installs as [name], i (name)}
          <button class:on={tab === i} onclick={() => (tab = i)}>{name}</button>
        {/each}
        <button class="copy" onclick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre>{installs[tab][1]}</pre>
    </div>

    <p class="more">
      <a href="/docs/installing">Other ways to install</a>
      {#if version}<span>Latest release <a href="https://github.com/S42yt/FreSH/releases/tag/v{version}">{version}</a></span>{/if}
    </p>
  </section>

  <figure class="shot">
    <img src={screenshot} alt="A FreSH session running ls, awk, a pipeline through sort and head, and the ok and warn helpers" width="960" height="480" />
  </figure>

  <section class="why">
    <div>
      <h2>Bash that actually works</h2>
      <p>
        Every feature in the <a href="/docs/bash">compatibility list</a> has a test. On every push, CI runs the same scripts
        through real bash and through FreSH and fails on any difference.
      </p>
    </div>
    <div>
      <h2>The tools come with it</h2>
      <p>
        <code>awk</code>, <code>sed</code>, <code>grep</code>, <code>sort</code> and friends are built in. A script behaves
        the same on a fresh machine with nothing else installed.
      </p>
    </div>
    <div>
      <h2>At home on Windows</h2>
      <p>
        Start a line with a PowerShell cmdlet or a cmd builtin and FreSH hands it to the right shell. Themes, plugins and a
        git prompt are there when you want them.
      </p>
    </div>
  </section>

  <section class="speed">
    <h2>Starts before you notice</h2>
    <p>Time to start, run nothing and exit, on the same Windows machine.</p>
    <table>
      <tbody>
        {#each shells as [name, command, ms] (name)}
          <tr class:us={name === 'FreSH'}>
            <td>{name}</td>
            <td><code>{command}</code></td>
            <td class="ms">{ms}</td>
          </tr>
        {/each}
      </tbody>
    </table>
    <p class="small">How it was measured is in <a href="/docs/benchmarks">benchmarks</a>.</p>
  </section>

  <section class="blog">
    <h2>From the blog</h2>
    <ul>
      {#each posts as post (post.route)}
        <li>
          <a href={post.route}>{post.title}</a>
          {#if post.date}<span>{day(post.date)}</span>{/if}
        </li>
      {/each}
    </ul>
  </section>
</main>

<style>
  main {
    max-width: 52rem;
    margin: 0 auto;
    padding: 0 24px;
  }

  main a {
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-decoration-thickness: 1.5px;
    text-underline-offset: 3px;
  }

  main a:hover {
    color: var(--accent-ink);
  }

  code {
    font-size: 0.88em;
  }

  .hero {
    padding: 88px 0 40px;
  }

  h1 {
    margin: 0;
    font-size: clamp(2.2rem, 6vw, 3.4rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.025em;
  }

  .lead {
    max-width: 40rem;
    margin: 20px 0 32px;
    font-size: 1.18rem;
    color: var(--muted);
  }

  .install {
    border: 1px solid var(--rule);
    border-radius: 10px;
    background: var(--code-bg);
    overflow: hidden;
  }

  .tabs {
    display: flex;
    flex-wrap: wrap;
    border-bottom: 1px solid var(--rule);
    font-size: 0.9rem;
  }

  .tabs button {
    padding: 9px 16px;
    border: 0;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    background: none;
    color: var(--muted);
    font: inherit;
    cursor: pointer;
  }

  .tabs button.on {
    color: var(--ink);
    border-bottom-color: var(--accent);
  }

  .tabs .copy {
    margin-left: auto;
  }

  .tabs .copy:hover {
    color: var(--ink);
  }

  .install pre {
    margin: 0;
    padding: 16px 18px;
    overflow-x: auto;
    font-size: 0.88rem;
    line-height: 1.7;
  }

  .more {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 24px;
    margin: 14px 0 0;
    font-size: 0.93rem;
    color: var(--muted);
  }

  .shot {
    margin: 24px 0 0;
  }

  .shot img {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid var(--rule);
    border-radius: 10px;
  }

  h2 {
    margin: 0 0 8px;
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .why {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px;
    padding-top: 80px;
  }

  .why p {
    margin: 0;
    color: var(--muted);
  }

  .speed,
  .blog {
    padding-top: 80px;
  }

  .speed h2,
  .blog h2 {
    font-size: 1.5rem;
  }

  .speed > p {
    margin: 0 0 20px;
    color: var(--muted);
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  td {
    padding: 10px 0;
    border-bottom: 1px solid var(--rule);
  }

  td:first-child {
    width: 30%;
  }

  .ms {
    text-align: right;
    font-family: var(--mono);
    font-size: 0.92rem;
    color: var(--muted);
  }

  .us td {
    font-weight: 600;
  }

  .us .ms {
    color: var(--accent-ink);
  }

  .small {
    margin: 16px 0 0;
    font-size: 0.93rem;
    color: var(--muted);
  }

  .blog ul {
    list-style: none;
    margin: 20px 0 0;
    padding: 0;
  }

  .blog li {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 4px 24px;
    padding: 12px 0;
    border-bottom: 1px solid var(--rule);
  }

  .blog li a {
    text-decoration: none;
    font-weight: 500;
  }

  .blog li span {
    color: var(--faint);
    font-size: 0.93rem;
  }

  @media (max-width: 760px) {
    .hero {
      padding-top: 56px;
    }

    .why {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }

    td:nth-child(2) {
      display: none;
    }
  }

  @media (max-width: 600px) {
    main {
      padding: 0 16px;
    }
  }
</style>
