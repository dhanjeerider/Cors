# Contributing to Indian TMDB Proxy

Thank you for your interest in contributing to the Indian TMDB Proxy project! 🎉

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:
- A clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Your environment (browser, OS, etc.)

### Suggesting Features

We welcome feature suggestions! Please open an issue with:
- A clear description of the feature
- Why it would be useful
- Any implementation ideas you have

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and type checking:
   ```bash
   npm run typecheck
   npm run build
   ```
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Code Style

- Use TypeScript for all new code
- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Testing

Before submitting a PR:
- Ensure the build passes: `npm run build`
- Run type checking: `npm run typecheck`
- Test the proxy endpoints manually

## Development Setup

```bash
# Clone the repository
git clone <your-fork-url>

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Questions?

Join our [Telegram Group](https://t.me/+_lJ14CGAOgkxNGM9) for questions and discussions!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
