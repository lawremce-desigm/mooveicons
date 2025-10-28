# Moove Icons

A sleek and powerful Figma plugin that allows you to browse and insert Material Design icons from Iconify directly into your Figma designs.

![Plugin Preview](https://img.shields.io/badge/Figma-Plugin-purple?style=flat-square&logo=figma)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=flat-square)

## ✨ Features

- **🎨 Material Design Icons**: Access thousands of Material Design icons from Iconify
- **🔍 Smart Search**: Find icons quickly with intelligent search functionality
- **🎭 Style Filtering**: Filter icons by style (Filled, Outlined, Rounded, Two-tone, Sharp)
- **📱 Responsive Design**: Clean, modern UI optimized for Figma's plugin environment
- **⚡ Fast Loading**: Efficient pagination and lazy loading for smooth performance
- **🎯 One-Click Insert**: Insert icons directly into your Figma canvas with a single click
- **🔄 Infinite Scroll**: Seamlessly browse through large icon collections

## 🚀 Installation

### For Users

1. **Download the Plugin**:
   - Clone this repository or download the ZIP file
   - Extract the files to a local directory

2. **Install in Figma**:
   - Open Figma Desktop App
   - Go to `Plugins` → `Development` → `Import plugin from manifest...`
   - Select the `manifest.json` file from this project
   - The plugin will appear in your plugins list

3. **Use the Plugin**:
   - Open any Figma file
   - Go to `Plugins` → `Development` → `Moove Icons`
   - Start browsing and inserting icons!

### For Developers

```bash
# Clone the repository
git clone https://github.com/yourusername/mooveicons.git
cd mooveicons

# The plugin is ready to use - no build process required!
```

## 📖 Usage

1. **Open the Plugin**: Launch Moove Icons from the Figma plugins menu
2. **Browse Icons**: Scroll through the Material Design icon collection
3. **Search**: Use the search bar to find specific icons
4. **Filter by Style**: Use the dropdown to filter icons by style
5. **Insert Icons**: Click any icon to insert it into your Figma canvas
6. **Position**: The icon will be placed at the center of your viewport

## 🛠️ Development

### Project Structure

```
mooveicons/
├── manifest.json          # Figma plugin configuration
├── code.js               # Plugin logic and Figma API integration
├── ui.html               # Plugin UI with HTML, CSS, and JavaScript
├── README.md             # Project documentation
├── LICENSE               # MIT License
├── package.json          # Project metadata
└── CONTRIBUTING.md       # Contribution guidelines
```

### Key Components

- **`manifest.json`**: Defines the plugin metadata, permissions, and entry points
- **`code.js`**: Handles communication between Figma and the UI, manages icon insertion
- **`ui.html`**: Contains the complete UI with embedded CSS and JavaScript

### API Integration

The plugin integrates with the [Iconify API](https://api.iconify.design) to:
- Fetch Material Design icons
- Search through icon collections
- Retrieve SVG data for insertion

## 🎨 Customization

### Adding New Icon Sets

To add support for additional icon sets:

1. Update the API calls in `ui.html` to target different prefixes
2. Modify the search functionality to include new collections
3. Update the style filter options if needed

### Styling Changes

All styles are contained within the `<style>` section of `ui.html`. Key areas:
- `.header`: Search bar and filter styling
- `.icon-card`: Individual icon styling
- `.loading`: Loading state animations
- Responsive breakpoints for different screen sizes

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Iconify](https://iconify.design/) for providing the amazing icon API
- [Material Design Icons](https://materialdesignicons.com/) for the comprehensive icon set
- [Figma](https://figma.com/) for the powerful plugin platform

## 📞 Support

- 🐛 **Bug Reports**: [Open an issue](https://github.com/yourusername/mooveicons/issues)
- 💡 **Feature Requests**: [Start a discussion](https://github.com/yourusername/mooveicons/discussions)
- 📧 **Contact**: [Your email or social media]

## 🔄 Changelog

### Version 1.0.0
- Initial release
- Material Design Icons integration
- Search and filtering functionality
- Responsive UI design
- One-click icon insertion

---

Made with ❤️ for the Figma community
# mooveicons
