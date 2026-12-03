<script lang="ts">
  import { untrack } from 'svelte';

  type Segment = [string, string];
  type Line = Segment[];

  const steps: { command: string; output: Line[] }[] = [
    {
      command: 'ls',
      output: [
        [['dir', 'src/'], ['', '        build.frsh  people.txt  README.md']],
        [['dim', 'λ 1 directory, 3 files, 82 B']]
      ]
    },
    {
      command: `awk '$2 > 28 { print $1 " is " $2 }' people.txt`,
      output: [[['', 'alice is 30']], [['', 'carol is 41']]]
    },
    {
      command: 'cat people.txt | sort | head -n 2',
      output: [[['', 'alice 30 london']], [['', 'bob 25 paris']]]
    },
    {
      command: 'name=world; echo "hello ${name^^}"',
      output: [[['', 'hello WORLD']]]
    },
    {
      command: '[[ -f build.frsh ]] && ok "build script is here"',
      output: [[['ok', '✓'], ['', ' build script is here']]]
    },
    {
      command: 'have zig || warn "no zig on this box"',
      output: [[['warn', '!'], ['', ' no zig on this box']]]
    },
    {
      command: 'echo $((6 * 7))',
      output: [[['', '42']]]
    }
  ];

  const rows = 17;
  const starts = new Set(['|', '&&', '||', ';', 'do', 'then']);

  function highlight(command: string): Segment[] {
    const tokens = command.match(/'[^']*'|"[^"]*"|\s+|\[\[|\]\]|&&|\|\||[|;]|[^\s|;&'"]+/g) ?? [];
    const out: Segment[] = [];
    let first = true;
    for (const token of tokens) {
      let kind = '';
      if (/^\s+$/.test(token)) {
        out.push(['', token]);
        continue;
      }
      if (/^['"]/.test(token) || /^\d+$/.test(token)) {
        kind = 'str';
      } else if (starts.has(token) || token === '[[' || token === ']]') {
        kind = 'op';
      } else if (/^-/.test(token)) {
        kind = 'dim';
      } else if (first && !token.includes('=')) {
        kind = 'cmd';
      }
      first = starts.has(token);
      out.push([kind, token]);
    }
    return out;
  }

  function cut(segments: Segment[], length: number): Segment[] {
    const out: Segment[] = [];
    for (const [kind, text] of segments) {
      if (length <= 0) {
        break;
      }
      out.push([kind, text.slice(0, length)]);
      length -= text.length;
    }
    return out;
  }

  function prompt(): Line {
    return [['user', 'you'], ['', ' '], ['path', '~/project']];
  }

  function full(): Line[] {
    return steps.flatMap((step) => [prompt(), [['', 'λ '], ...highlight(step.command)], ...step.output]);
  }

  let lines = $state<Line[]>([]);
  let idle = $state(true);
  let element: HTMLElement;

  $effect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lines = full().slice(-rows);
      return;
    }

    let stopped = false;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(element);

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const waitVisible = async () => {
      while (!visible && !stopped) {
        await sleep(300);
      }
    };
    const push = (line: Line) => {
      lines = [...lines, line].slice(-rows);
    };

    const run = async () => {
      while (!stopped) {
        lines = [];
        for (const step of steps) {
          push(prompt());
          push([['', 'λ ']]);
          await sleep(700);
          const segments = highlight(step.command);
          idle = false;
          for (let n = 1; n <= step.command.length && !stopped; n++) {
            await waitVisible();
            lines = [...lines.slice(0, -1), [['', 'λ '], ...cut(segments, n)]];
            await sleep(35 + Math.random() * 55);
          }
          idle = true;
          await sleep(450);
          for (const line of step.output) {
            push(line);
          }
          await sleep(1100);
          if (stopped) {
            return;
          }
        }
        push(prompt());
        push([['', 'λ ']]);
        await sleep(4000);
      }
    };
    untrack(run);

    return () => {
      stopped = true;
      observer.disconnect();
    };
  });
</script>

<div class="term" bind:this={element} role="img" aria-label="A FreSH session: ls, awk, a pipeline through sort and head, parameter expansion, the ok and warn helpers, and arithmetic">
  <pre>{#each lines as line, i (i)}{#each line as [kind, text], j (j)}<span class={kind}>{text}</span>{/each}{#if i === lines.length - 1}<span class="cursor" class:blink={idle}></span>{/if}{'\n'}{/each}</pre>
</div>

<style>
  .term {
    border: 1px solid #29323c;
    border-radius: 10px;
    background: #0e1114;
    color: #d7dde3;
    overflow: hidden;
  }

  pre {
    height: calc(17 * 1.6em + 36px);
    margin: 0;
    padding: 18px 20px;
    overflow: hidden;
    font-size: 0.86rem;
    line-height: 1.6;
  }

  .user {
    color: #5ec47a;
  }

  .path {
    color: #5fa8ff;
  }

  .cmd {
    color: #6fd07a;
  }

  .str {
    color: #e0a84a;
  }

  .op {
    color: #c678dd;
  }

  .dim {
    color: #7d8791;
  }

  .dir {
    color: #5fa8ff;
    font-weight: 700;
  }

  .ok {
    color: #6fd07a;
    font-weight: 700;
  }

  .warn {
    color: #e0a84a;
  }

  .cursor {
    display: inline-block;
    width: 0.6em;
    height: 1.15em;
    vertical-align: text-bottom;
    background: #8df5c4;
  }

  .cursor.blink {
    animation: blink 1.1s steps(1) infinite;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  @media (max-width: 600px) {
    pre {
      padding: 14px;
      font-size: 0.72rem;
    }
  }
</style>
