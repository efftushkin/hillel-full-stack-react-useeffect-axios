# React useEffect & Axios - Hillel Full Stack Course

Educational project demonstrating React hooks (`useEffect`) and HTTP requests with Axios.

## Features

- **React Hooks** - useState and useEffect implementation
- **Axios Integration** - Asynchronous HTTP requests
- **Data Fetching** - Fetching memes from external API
- **Loading States** - Proper handling of loading, success, and error states
- **Dynamic Content** - NSFW toggle with automatic data refetching
- **Responsive Design** - Adaptive styling with dark theme support

## Project Structure

```
src/
├── components/
│   ├── DataFetcher.jsx      # Main component with useEffect and axios
│   └── DataFetcher.css       # Component styles
├── App.jsx                   # Root component with NSFW checkbox
└── main.jsx                  # Application entry point
```

## DataFetcher Component

The `DataFetcher` component demonstrates:

- ✅ **useEffect hook** for initiating async requests on component mount
- ✅ **Axios** for HTTP requests with async/await
- ✅ **State management** for data, loading, and error states
- ✅ **Conditional rendering** based on request state
- ✅ **Props handling** - accepts `nsfw` prop to control content type
- ✅ **Automatic refetch** - re-fetches data when `nsfw` prop changes

### API Used

- **Endpoint**: `https://abhi-api.vercel.app/api/fun/meme?nsfw=false`
- **Response**: Returns meme data with `title` and `meme_url`

## Installation

```bash
npm install
```

## Running the Project

```bash
npm run dev
```

## Dependencies

- **React** ^19.2.6 - UI library
- **Axios** - HTTP client for making API requests
- **Vite** ^8.0.12 - Build tool with HMR

## Tech Stack

- React + Vite
- JavaScript (ES6+)
- Axios for HTTP requests
- CSS3 with responsive design

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Vite Plugins

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)
