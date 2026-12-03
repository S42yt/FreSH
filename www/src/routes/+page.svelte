<script lang="ts">
  const repo = 'https://github.com/S42yt/FreSH';

  const installs = [
    {
      name: 'scoop',
      lines: ['scoop bucket add fresh https://github.com/S42yt/FreSH', 'scoop install fresh/fresh']
    },
    {
      name: 'winget',
      lines: ['winget install S42yt.FreSH']
    },
    {
      name: 'macOS / Linux',
      lines: ['sh -c "$(curl -fsSL https://raw.githubusercontent.com/S42yt/FreSH/master/install.sh)"']
    }
  ];

  const shells = [
    { name: 'FreSH -c exit', ms: 11.8, ours: true },
    { name: 'cmd /c exit', ms: 12.9 },
    { name: 'bash -c exit (Git Bash)', ms: 236 },
    { name: 'pwsh -c exit', ms: 570 }
  ];
  const slowest = Math.max(...shells.map((shell) => shell.ms));

  const docs = [
    {
      title: 'Using it',
      links: [
        ['shortcuts', 'docs/shortcuts.md'],
        ['configuration', 'docs/configuration.md'],
        ['themes', 'docs/themes.md'],
        ['plugins', 'docs/plugins.md']
      ]
    },
    {
      title: 'Writing scripts',
      links: [
        ['scripting', 'docs/scripting.md'],
        ['bash compatibility', 'docs/bash.md'],
        ['awk', 'docs/awk.md'],
        ['command reference', 'docs/commands.md'],
        ['how it fails', 'docs/errors.md']
      ]
    },
    {
      title: 'Getting and trusting it',
      links: [
        ['installing', 'docs/installing.md'],
        ['verifying a download', 'docs/verifying.md'],
        ['code signing', 'docs/code-signing.md']
      ]
    },
    {
      title: 'Working on it',
      links: [
        ['building', 'docs/building.md'],
        ['benchmarks', 'docs/benchmarks.md'],
        ['tests', 'tests/README.md'],
        ['blog', 'blog/README.md']
      ]
    }
  ];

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
      await navigator.clipboard.writeText(installs[tab].lines.join('\n'));
      copied = true;
      setTimeout(() => (copied = false), 1500);
    } catch {}
  }
</script>

<svelte:head>
  <title>FreSH, bash scripts on Windows, unchanged</title>
  <meta name="description" content="A shell that runs bash scripts on Windows, unchanged. No WSL, no MSYS2, no Git Bash. One executable, written in C." />
</svelte:head>

<section class="wrap hero">
  <div class="pitch">
    {#if version}
      <a class="tag" href="{repo}/releases/tag/v{version}"><span class="lambda">λ</span> v{version} is out</a>
    {/if}
    <h1>Runs bash scripts on Windows, <em>unchanged.</em></h1>
    <p class="lead">
      No WSL, no MSYS2, no Git Bash. One executable, written in C, that starts quicker than <code>cmd</code>. The same
      shell runs on macOS and Linux, on ARM as well as x64.
    </p>

    <div class="install">
      <div class="tabs" role="tablist">
        {#each installs as install, i (install.name)}
          <button role="tab" aria-selected={tab === i} class:on={tab === i} onclick={() => (tab = i)}>{install.name}</button>
        {/each}
        <button class="copy" onclick={copy}>{copied ? 'copied' : 'copy'}</button>
      </div>
      <pre>{#each installs[tab].lines as line (line)}<span class="dollar">$ </span>{line}{'\n'}{/each}</pre>
    </div>

    <p class="alt">
      Or grab <a href="{repo}/releases/latest">FreSH.exe</a> and put it on your <code>PATH</code>. Nothing else is
      needed.
    </p>
  </div>

  <div class="term" aria-label="A FreSH session">
    <div class="chrome"><i></i><i></i><i></i><span>~/project</span></div>
    <pre><span class="c">λ</span>  FreSH {version || ''}
<span class="d">type help for the basics, edit ~/.freshrc to make it yours</span>

<span class="u">musa</span> <span class="p">~/project</span>
λ <span class="c">ls</span>
<span class="p">src/</span>        <span class="s">main.c</span>      build.frsh  people.txt  README.md
<span class="d">λ 1 directory, 4 files, 100 B</span>
<span class="u">musa</span> <span class="p">~/project</span>
λ <span class="c">awk</span> <span class="s">'$2 > 28 &lbrace; print $1 " is " $2 &rbrace;'</span> people.txt
alice is 30
carol is 41
<span class="u">musa</span> <span class="p">~/project</span>
λ <span class="c">cat</span> people.txt <span class="o">|</span> <span class="c">sort</span> <span class="o">|</span> <span class="c">head</span> -n <span class="s">2</span>
alice 30 london
bob 25 paris
<span class="u">musa</span> <span class="p">~/project</span>
λ <span class="o">[[</span> -f build.frsh <span class="o">]]</span> <span class="o">&&</span> <span class="c">ok</span> <span class="s">"build script is here"</span>
<span class="c">✓</span> build script is here
<span class="u">musa</span> <span class="p">~/project</span>
λ <span class="c">have</span> gcc <span class="o">||</span> <span class="c">warn</span> <span class="s">"no compiler on this box"</span>
<span class="s">!</span> no compiler on this box
<span class="u">musa</span> <span class="p">~/project</span>
λ <span class="c">grep</span> -n alice people<span class="cursor"></span></pre>
  </div>
</section>

<section class="wrap points">
  <div>
    <h2><span class="n">01</span> Bash, honestly</h2>
    <p>
      What "unchanged" means is written down in <a href="{repo}/blob/master/docs/bash.md">bash compatibility</a>: what
      works, what does not, and why. On every push CI runs the same scripts through real bash and through FreSH, and fails
      on any difference.
    </p>
  </div>
  <div>
    <h2><span class="n">02</span> The tools are inside</h2>
    <p>
      <code>awk</code>, <code>sed</code>, <code>grep</code>, <code>sort</code> and the rest are built in. A pipeline does not
      spawn a process per stage, and a script behaves the same on a machine with nothing else installed.
    </p>
  </div>
  <div>
    <h2><span class="n">03</span> It speaks Windows</h2>
    <p>
      A line that starts with a PowerShell cmdlet or a cmd builtin is handed to the right shell whole, so you never have to
      leave. Themes, plugins and a git prompt come along without slowing it down.
    </p>
  </div>
</section>

<section class="wrap bench">
  <h2>Start, run nothing, exit</h2>
  <div class="bars">
    {#each shells as shell (shell.name)}
      <div class="row" class:ours={shell.ours}>
        <code class="label">{shell.name}</code>
        <div class="track"><div class="fill" style:width="{(shell.ms / slowest) * 100}%"></div></div>
        <span class="ms">{shell.ms} ms</span>
      </div>
    {/each}
  </div>
  <p class="note">
    About 25× quicker than Git Bash. Every number has a method and a script behind it in
    <a href="{repo}/blob/master/docs/benchmarks.md">benchmarks</a>.
  </p>
</section>

<section class="wrap docs">
  <h2>Read the docs</h2>
  <div class="grid">
    {#each docs as group (group.title)}
      <div>
        <h3>{group.title}</h3>
        <ul>
          {#each group.links as [label, path] (path)}
            <li><a href="{repo}/blob/master/{path}">{label}</a></li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>
</section>

<style>
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    gap: 56px;
    align-items: center;
    padding-top: 88px;
    padding-bottom: 48px;
  }

  .tag {
    display: inline-flex;
    gap: 8px;
    margin-bottom: 22px;
    padding: 4px 12px;
    border: 1px solid var(--rule);
    border-radius: 999px;
    font-family: var(--mono);
    font-size: 0.8rem;
    color: var(--muted);
    text-decoration: none;
  }

  .tag:hover {
    border-color: var(--accent);
    color: var(--ink);
  }

  .lambda {
    color: var(--accent-ink);
  }

  h1 {
    font-size: clamp(2.2rem, 5vw, 3.3rem);
    font-weight: 750;
  }

  h1 em {
    font-style: normal;
    color: var(--accent-ink);
  }

  .lead {
    margin: 20px 0 28px;
    font-size: 1.1rem;
    color: var(--muted);
  }

  code {
    font-size: 0.9em;
  }

  .install {
    border: 1px solid var(--rule);
    border-radius: 12px;
    background: var(--surface);
    overflow: hidden;
  }

  .tabs {
    display: flex;
    border-bottom: 1px solid var(--rule);
  }

  .tabs button {
    padding: 9px 16px;
    border: 0;
    border-bottom: 2px solid transparent;
    background: none;
    color: var(--faint);
    font-family: var(--mono);
    font-size: 0.82rem;
    cursor: pointer;
  }

  .tabs button.on {
    color: var(--ink);
    border-bottom-color: var(--accent);
  }

  .install pre {
    margin: 0;
    padding: 16px;
    overflow-x: auto;
    font-size: 0.86rem;
    line-height: 1.7;
  }

  .dollar {
    color: var(--faint);
    user-select: none;
  }

  .copy {
    align-self: center;
    margin: 0 10px 0 auto;
    padding: 3px 10px;
    border: 1px solid var(--rule);
    border-radius: 6px;
    background: var(--bg);
    color: var(--muted);
    font-family: var(--mono);
    font-size: 0.75rem;
    cursor: pointer;
  }

  .copy:hover {
    color: var(--accent-ink);
  }

  .alt {
    margin-top: 16px;
    font-size: 0.92rem;
    color: var(--faint);
  }

  .alt a,
  .points a,
  .note a {
    color: var(--ink);
    text-decoration-color: var(--accent);
    text-underline-offset: 3px;
  }

  .term {
    border: 1px solid #2d3845;
    border-radius: 14px;
    background: var(--term-bg);
    color: var(--term-ink);
    box-shadow: 0 30px 80px -30px rgb(0 0 0 / 0.6);
    overflow: hidden;
  }

  .chrome {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 11px 14px;
    border-bottom: 1px solid #222a33;
    background: #1b2128;
  }

  .chrome i {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: #2d3845;
  }

  .chrome span {
    margin-left: 10px;
    font-family: var(--mono);
    font-size: 0.75rem;
    color: var(--term-dim);
  }

  .term pre {
    margin: 0;
    padding: 18px 20px 22px;
    overflow-x: auto;
    font-size: 0.8rem;
    line-height: 1.55;
  }

  .term .c {
    color: var(--term-cmd);
  }

  .term .d {
    color: var(--term-dim);
  }

  .term .u {
    color: var(--term-user);
  }

  .term .p {
    color: var(--term-path);
  }

  .term .s {
    color: var(--term-str);
  }

  .term .o {
    color: var(--term-op);
  }

  .cursor {
    display: inline-block;
    width: 0.6em;
    height: 1.1em;
    margin-left: 1px;
    vertical-align: text-bottom;
    background: #8df5c4;
    animation: blink 1.1s steps(1) infinite;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cursor {
      animation: none;
    }
  }

  .points {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 40px;
    padding-top: 72px;
  }

  .points h2 {
    font-size: 1.05rem;
    margin-bottom: 10px;
  }

  .n {
    color: var(--accent-ink);
    margin-right: 6px;
  }

  .points p {
    margin: 0;
    color: var(--muted);
  }

  .bench,
  .docs {
    padding-top: 96px;
  }

  .bench h2,
  .docs h2 {
    font-size: 1.5rem;
    margin-bottom: 28px;
  }

  .bars {
    display: grid;
    gap: 14px;
  }

  .row {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr) 72px;
    gap: 18px;
    align-items: center;
    font-size: 0.88rem;
  }

  .label {
    color: var(--muted);
  }

  .track {
    height: 10px;
    border-radius: 999px;
    background: var(--surface);
    overflow: hidden;
  }

  .fill {
    min-width: 6px;
    height: 100%;
    border-radius: 999px;
    background: var(--faint);
  }

  .ms {
    font-family: var(--mono);
    text-align: right;
    color: var(--muted);
  }

  .ours .label,
  .ours .ms {
    color: var(--ink);
    font-weight: 700;
  }

  .ours .fill {
    background: var(--accent);
  }

  .note {
    margin-top: 24px;
    color: var(--faint);
    font-size: 0.92rem;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
  }

  .docs h3 {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--faint);
    margin-bottom: 12px;
  }

  .docs ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 6px;
  }

  .docs a {
    text-decoration: none;
  }

  .docs a:hover {
    color: var(--accent-ink);
  }

  @media (max-width: 900px) {
    .hero {
      grid-template-columns: minmax(0, 1fr);
      padding-top: 56px;
    }

    .points,
    .grid {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }

  @media (max-width: 600px) {
    .points,
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .row {
      grid-template-columns: minmax(0, 1fr) 64px;
      gap: 6px 12px;
    }

    .label {
      grid-column: 1 / -1;
    }

    .term pre {
      font-size: 0.7rem;
    }
  }
</style>
