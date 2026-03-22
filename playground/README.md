# 🎡 Vero - Playground

This directory contains isolated test environments to ensure Vero works
flawlessly across any JavaScript runtime. Since Vero is designed to be
isomorphic and zero-dependency, this playground serves as our live testing lab.

## 🚀 How to test locally

0. _**Prerequisites**_: To test the specific server-side runtimes, you must have
   Node.js, Deno, or Bun installed globally on your machine.

1. First, navigate to the playground directory and install the necessary
   development dependencies (Vite for browsers and Wrangler for Cloudflare
   Workers):

```bsh
cd playground
```

```bsh
pnpm install
```

## 🏘 Run the environments

2. Choose your preferred runtime below to test the visual logger. You can simply
   copy and paste the commands:

Node.js

```bsh
pnpm run node
```

Deno

```bsh
pnpm run deno
```

Bun

```bsh
pnpm run bun
```

Cloudflare Workers (Edge)

```bsh
pnpm run worker
```

Browsers (via Vite)

```bsh
pnpm run vite
```

> 💡 Tip: These playground scripts import Vero directly from the local source
> code. Any changes you make to the core library will be immediately reflected
> here without needing to build or publish!
