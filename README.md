# Microfrontend: React Host + Vue Remote

This project demonstrates a microfrontend architecture using Webpack Module Federation, where a React application (host) dynamically loads and renders Vue.js components (remote) at runtime.

## 🏗️ Architecture Overview

- **Host Application** (`host-app/`): React application that serves as the container
- **Remote Application** (`vue-app/`): Vue.js application that exposes components via Module Federation
- **Module Federation**: Webpack 5's Module Federation enables runtime sharing of modules between applications

## 📁 Project Structure

```
microfrontend-react-vue/
├── host-app/                 # React host application
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── VueWrapper.jsx   # Wrapper component for Vue components
│   │   └── main.jsx         # React entry point
│   ├── webpack.config.js    # Host webpack configuration
│   └── package.json
├── vue-app/                  # Vue remote application
│   ├── src/
│   │   ├── components/
│   │   │   ├── VueButton.vue # Exposed Vue component
│   │   │   └── HelloWorld.vue
│   │   └── App.vue          # Main Vue component
│   ├── webpack.config.js    # Remote webpack configuration
│   └── package.json
├── .gitignore               # Global git ignore
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install dependencies for both applications:**

```bash
# Install host app dependencies
cd host-app
npm install

# Install remote app dependencies
cd ../vue-app
npm install

# Return to root
cd ..
```

### Running the Applications

You need to run both applications simultaneously since the host depends on the remote.

#### Terminal 1: Start the Vue Remote App

```bash
cd vue-app
npm start
```

The Vue app will start on `http://localhost:3001`

#### Terminal 2: Start the React Host App

```bash
cd host-app
npm start
```

The React app will start on `http://localhost:3000`

### Accessing the Application

Open your browser and navigate to `http://localhost:3000` to see the React host application with the embedded Vue component.

## 🔧 How It Works

### Module Federation Configuration

**Host App** (`host-app/webpack.config.js`):

```javascript
new ModuleFederationPlugin({
  name: "host",
  remotes: {
    vueApp: "vueApp@http://localhost:3001/remoteEntry.js",
  },
  shared: {
    react: { eager: true },
    "react-dom": { eager: true },
    vue: { eager: true },
  },
});
```

**Remote App** (`vue-app/webpack.config.js`):

```javascript
new ModuleFederationPlugin({
  name: "vueApp",
  filename: "remoteEntry.js",
  exposes: {
    "./VueButton": "./src/components/VueButton.vue",
  },
  shared: ["vue"],
});
```

### Component Integration

The React host app uses `VueWrapper.jsx` to dynamically import and render the Vue component:

```jsx
// Dynamic import from remote
import("vueApp/VueButton").then((module) => {
  const VueButton = module.default;
  const app = createApp(VueButton);
  app.mount(containerRef.current);
});
```

## 🛠️ Development

### Available Scripts

**Host App:**

- `npm start` - Start development server
- `npm run build` - Build for production

**Remote App:**

- `npm start` - Start development server
- `npm run build` - Build for production

### Adding New Remote Components

1. Create your Vue component in `vue-app/src/components/`
2. Expose it in `vue-app/webpack.config.js`:

```javascript
exposes: {
  "./YourComponent": "./src/components/YourComponent.vue",
  // ... existing exposes
}
```

3. Import and use it in the host app:

```javascript
import("vueApp/YourComponent").then((module) => {
  // Use the component
});
```

## 🎯 Key Features

- **Runtime Integration**: Vue components are loaded dynamically without rebuilding the host
- **Shared Dependencies**: React, Vue, and other libraries are shared between applications
- **Independent Development**: Host and remote apps can be developed and deployed separately
- **Technology Agnostic**: Host and remote can use different frameworks

## 🔍 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000 and 3001 are available
2. **CORS issues**: Both apps run on different ports, ensure proper CORS configuration if needed
3. **Module not found**: Make sure both apps are running and accessible

### Build Issues

If you encounter build errors:

1. Clear node_modules: `rm -rf node_modules && npm install`
2. Check webpack configurations for syntax errors
3. Ensure all dependencies are properly installed

## 📚 Learn More

- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Microfrontends](https://micro-frontends.org/)
- [React Documentation](https://reactjs.org/)
- [Vue.js Documentation](https://vuejs.org/)
