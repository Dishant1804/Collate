export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Is Collate free and open source?',
    answer:
      'Yes. Collate is free and open source under the MIT license, with source code on GitHub. macOS builds are signed with an Apple Developer ID and notarized, and no account or subscription is required.',
  },
  {
    question: 'Which operating systems and architectures does Collate support?',
    answer:
      'Collate runs natively on macOS 13 (Ventura) or newer as a universal binary for Apple Silicon and Intel, and on Linux (x86_64 and arm64) with glibc 2.35 or newer under X11 or Wayland.',
  },
  {
    question: 'How do I install Collate?',
    answer:
      'On macOS, run brew install --cask dishant1804/tap/collate or download the universal DMG from GitHub Releases. On macOS or Linux, you can also run npx collate-app@latest (requires Node.js 18 or newer) or unpack the Linux tarball from the latest release.',
  },
  {
    question: 'Can Collate replace my git difftool and git mergetool?',
    answer:
      'Yes. You can configure Collate from Settings > Review or the Help menu, or point ~/.gitconfig at collate and collate --merge. Its 3-way merge editor lets you step through conflicts with n and p and choose ours, theirs, or both with 1, 2, and 3.',
  },
  {
    question: 'How does Collate work with AI coding agents over MCP?',
    answer:
      'Running collate --mcp starts a Model Context Protocol server that connects to open Collate windows over local Unix sockets. Coding agents like Claude Code can inspect your current diff, jump to files or lines, select ranges, and leave review comments, while destructive actions still ask you first.',
  },
  {
    question: 'Can I stage individual lines or words and undo commits?',
    answer:
      'Yes. In addition to whole files and hunks, Collate lets you stage (a), unstage (u), or discard (x) selected lines and pick single word changes (p). Press Cmd+Enter to commit what is staged, and Cmd+Z to undo the last commit, merge, rebase, pull, reset, cherry-pick, revert, or branch switch.',
  },
  {
    question: 'How fast is Collate on large repositories?',
    answer:
      'Measured on an Apple M5 Pro using scripts/bench-set.py, Collate opens a 416-file, 95,280-line change in 76 ms, refreshes in 12 ms, and keeps 99% of scroll frames at or under 9.2 ms. Editing one file in that review triggers about 6 ms of incremental rediffing, and 390 changed files fit in 5.5 MB.',
  },
  {
    question: 'Does Collate collect telemetry or send my code anywhere?',
    answer:
      'No. There is no telemetry and no analytics inside the app. Settings, project lists, and review comments stay in your home folder, and external network requests only happen for explicit git remotes, optional GitHub PRs/Issues via gh, commit author avatars, and on-demand tree-sitter grammars.',
  },
];
