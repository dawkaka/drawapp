# Draaaw

A canvas drawing app for the web, use it, please!

## Table of Contents

- Features
- Installation
- Contributing
- License

## Features

💯 Free & open-source

🎨 Infinite, canvas-based whiteboard

🌙 Dark mode

🍳 Panning support

📷 Image support

🖼️ Export to PNG, SVG & clipboard

💾 Save drawings on the edge and share links

🔨 Wide range of tools - rectangle, circle, diamond, image, arrow, line, free-draw, eraser etc

🔙 Undo / Redo

⌨️ Keyboard shortcuts!

## Installation

To install and run the project, follow these steps:

1. Clone the repository:
   `git clone https://github.com/dawkaka/drawapp.git`

2. Install the dependencies:
   `npm install`

3. Start the development server:
   `npm run dev`

4. Open your web browser and navigate to http://localhost:5173 to see the project running.

### Using your own backend

Shared links are stored by [drawapp-backend](https://github.com/dawkaka/drawapp-backend). By default the app talks to the hosted one. To use your own, copy `.env.example` to `.env.local` and set `VITE_API_URL` to your deployment.

### Who can edit a shared link

Anyone with a share link can open the drawing. Only the browser that created the link can update or delete it: the backend returns a secret edit token when the link is saved, and the app keeps it with your saved links. Clearing site data removes the token, and with it the ability to edit that link.

## Contributing

All contributions to this project are welcomed! Here's how you can get started:

1. Fork the repository.

2. Clone your forked repository to your local machine:

`git clone https://github.com/dawkaka/drawapp.git`

3. Create a new branch:

`git checkout -b my-new-feature`

4. Make changes by looking through the issues and commit them:

```git add .
 git commit -m "Add some feature"
```

5.  Push your changes to your forked repository:

`git push origin my-new-feature`

6. Submit a pull request to the original repository.

I'll merge without a review (YOLO). Thanks for contributing!

## License

This project is licensed under the MIT license. See the LICENSE file for details.
