module.exports = {
    content: [
      './index.html',
      './src/**/*.{js,ts,jsx,tsx}', // ✅ make sure your paths are listed
    ],
    theme: {
      extend: {},
    },
    plugins: [
        require("tailwindcss-animate"), // ✅ ShadCN needs this
        // Add back your old plugins if removed
      ]
  };