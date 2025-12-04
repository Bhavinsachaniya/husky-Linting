# Husky Configuration Demo

This project demonstrates a minimal and professional setup for [Husky](https://typicode.github.io/husky/) to enforce code quality using Git hooks.

## Overview

Husky is configured to run tests before every commit. If the tests fail, the commit is aborted, ensuring that only passing code is committed to the repository.

## Prerequisites

- [Bun](https://bun.sh/) runtime installed.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Bhavinsachaniya/husky-Linting
   cd husky-Linting
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Prepare Husky:
   ```bash
   bun run prepare
   ```

## Usage

The `pre-commit` hook is configured to run `bun test`.

### Verifying the Setup

1. Make a change to any file or create a new one.
2. Stage the changes:
   ```bash
   git add .
   ```
3. Attempt to commit:
   ```bash
   git commit -m "Test commit"
   ```

Husky will automatically trigger `bun test`.
- **Success:** If tests pass, the commit will proceed.
- **Failure:** If tests fail, the commit will be blocked.

## Configuration

The Husky hook is defined in `.husky/pre-commit`:

```bash
bun test
```
