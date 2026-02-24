# Getting Started

This guide will help you get up and running with RavenPair quickly.

## Prerequisites

Before you begin, make sure you have:

- [Node.js](https://nodejs.org/) version 18 or higher
- A package manager such as `npm`, `yarn`, or `pnpm`

## Installation

Clone the repository and install dependencies:

```sh
git clone https://github.com/ravenpair/docs.git
cd docs
npm install
```

## Running the Dev Server

Start the local development server:

```sh
npm run docs:dev
```

The documentation site will be available at `http://localhost:5173`.

## Building for Production

To build the static site:

```sh
npm run docs:build
```

The output will be placed in `docs/.vitepress/dist`.

## Next Steps

- Learn more about [what RavenPair is](/guide/what-is-ravenpair)
