# Picnic Games Website

A modern, responsive website for discovering and sharing fun outdoor and indoor games for picnics, parties, and family gatherings.

## Features

- **Responsive Design**: Works on all devices from mobile to desktop
- **Game Library**: Browse a collection of games with filters by category
- **Interactive Map**: Find nearby parks and picnic spots
- **Itinerary Planner**: Plan your perfect picnic day
- **Contact Form**: Get in touch with questions or feedback
- **Newsletter Subscription**: Stay updated with the latest games and tips

## Technologies Used

- HTML5, CSS3, JavaScript (ES6+)
- [Bootstrap 5](https://getbootstrap.com/)
- [Font Awesome](https://fontawesome.com/) for icons
- [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/) for animations
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/overview)

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Code editor (VS Code, Sublime Text, etc.)
- (Optional) Local web server for development

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/picnic-games.git
   cd picnic-games
   ```

2. Open `index.html` in your web browser

## Project Structure

```
picnic-games/
├── assets/               # Static assets
│   ├── css/             # Stylesheets
│   ├── js/              # JavaScript files
│   └── images/          # Image files
├── includes/            # Reusable HTML components
│   ├── header.html      # Site header
│   └── footer.html      # Site footer
├── index.html           # Homepage
├── games.html           # Game library
├── itinerary.html       # Picnic planner
├── contact.html         # Contact page
└── README.md            # This file
```

## Customization

### Colors

Edit the CSS variables in `assets/css/style.css` to customize the color scheme:

```css
:root {
    --primary: #4e73df;
    --secondary: #858796;
    --success: #1cc88a;
    --info: #36b9cc;
    --warning: #f6c23e;
    --danger: #e74a3b;
    --light: #f8f9fc;
    --dark: #5a5c69;
    --outdoor: #1cc88a;
    --indoor: #4e73df;
    --kids: #f6c23e;
    --couples: #e74a3b;
}
```

### Google Maps API

To enable the interactive map:

1. Get a Google Maps API key from the [Google Cloud Console](https://console.cloud.google.com/)
2. Replace `YOUR_GOOGLE_MAPS_API_KEY` in `includes/footer.html` with your actual API key

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS 12+)
- Chrome for Android (latest)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Bootstrap](https://getbootstrap.com/) for the responsive framework
- [Font Awesome](https://fontawesome.com/) for the beautiful icons
- [AOS](https://michalsnik.github.io/aos/) for the scroll animations
- [Unsplash](https://unsplash.com/) for the beautiful images
