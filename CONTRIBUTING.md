# Contributing to Moove Icons

Thank you for your interest in contributing to Moove Icons! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Bugs

Before creating a bug report, please check existing issues to avoid duplicates. When creating a bug report, please include:

- **Clear description** of the bug
- **Steps to reproduce** the issue
- **Expected behavior** vs **actual behavior**
- **Environment details** (Figma version, OS, etc.)
- **Screenshots** if applicable

### Suggesting Features

We welcome feature suggestions! Please:

- Check existing issues and discussions first
- Provide a clear description of the proposed feature
- Explain the use case and benefits
- Consider implementation complexity

### Code Contributions

#### Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/mooveicons.git
   cd mooveicons
   ```
3. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

#### Development Setup

This is a Figma plugin, so no complex build process is required:

1. **Test your changes** in Figma:
   - Open Figma Desktop App
   - Go to `Plugins` → `Development` → `Import plugin from manifest...`
   - Select the `manifest.json` file
   - Test your changes

2. **Make your changes** following our coding standards

#### Coding Standards

- **JavaScript**: Use modern ES6+ syntax
- **HTML/CSS**: Follow semantic HTML and clean CSS practices
- **Comments**: Add comments for complex logic
- **Performance**: Consider performance implications for large icon sets
- **Accessibility**: Ensure UI is accessible and keyboard navigable

#### Project Structure

```
mooveicons/
├── manifest.json          # Plugin configuration
├── code.js               # Plugin logic (Figma API)
├── ui.html               # UI implementation
├── README.md             # Documentation
├── LICENSE               # MIT License
├── package.json          # Project metadata
└── CONTRIBUTING.md       # This file
```

#### Key Areas for Contribution

- **UI/UX Improvements**: Better user experience, responsive design
- **Performance**: Faster loading, better memory management
- **New Features**: Additional icon sets, search improvements
- **Bug Fixes**: Resolve existing issues
- **Documentation**: Improve README, add examples

#### Testing Your Changes

1. **Manual Testing**:
   - Test all functionality in Figma
   - Verify icons load and insert correctly
   - Test search and filtering
   - Check responsive behavior

2. **Cross-platform Testing**:
   - Test on different operating systems if possible
   - Verify compatibility with different Figma versions

#### Submitting Changes

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Add: brief description of changes"
   ```

2. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request**:
   - Go to the original repository on GitHub
   - Click "New Pull Request"
   - Select your branch
   - Provide a clear description of your changes

#### Pull Request Guidelines

- **Clear title** describing the change
- **Detailed description** of what was changed and why
- **Reference any related issues** using `#issue-number`
- **Include screenshots** for UI changes
- **Test your changes** thoroughly before submitting

## 📋 Development Guidelines

### Code Style

- Use meaningful variable and function names
- Keep functions focused and small
- Add comments for complex logic
- Follow consistent indentation (2 spaces)

### UI/UX Principles

- **Simplicity**: Keep the interface clean and intuitive
- **Performance**: Optimize for fast loading and smooth interactions
- **Accessibility**: Ensure the plugin is usable by everyone
- **Responsive**: Work well in Figma's plugin environment

### API Usage

- **Respect rate limits** when calling external APIs
- **Handle errors gracefully** with fallbacks
- **Cache data** when appropriate to improve performance
- **Use HTTPS** for all external requests

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Environment**:
   - Operating System
   - Figma version
   - Browser (if applicable)

2. **Steps to reproduce**:
   - Clear, numbered steps
   - Expected vs actual behavior

3. **Additional context**:
   - Screenshots or screen recordings
   - Console errors (if any)
   - Any workarounds you've found

## 💡 Feature Requests

For feature requests, please:

1. **Check existing issues** first
2. **Describe the feature** clearly
3. **Explain the use case** and benefits
4. **Consider alternatives** and trade-offs

## 📚 Resources

- [Figma Plugin API Documentation](https://www.figma.com/plugin-docs/)
- [Iconify API Documentation](https://iconify.design/docs/api/)
- [Material Design Icons](https://materialdesignicons.com/)

## 🎯 Areas Needing Help

- **Documentation**: Improve README, add tutorials
- **Testing**: Add automated tests
- **Performance**: Optimize for large icon sets
- **Accessibility**: Improve keyboard navigation
- **Internationalization**: Add support for multiple languages

## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **GitHub Discussions**: For questions and general discussion
- **Email**: [Your contact information]

## 📄 License

By contributing to Moove Icons, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Moove Icons! 🎉
