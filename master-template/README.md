# ⚡ Atacama Plugin: Master Template V1 (URL Interceptor)

Welcome to **Master Template V1**! This is a foundational plugin template designed specifically for Atacama. 

This V1 template focuses entirely on **URL Interception** and **Custom Modals**. It is the perfect starting point if you want to build a plugin that catches specific links (like custom domains) and displays a specialized download interface.

---

## 🎯 How It Works

This plugin quietly registers a background listener using Atacama's API. 
Whenever a user pastes a URL into Atacama's main **Add Download Modal** (the `+` button in the sidebar), Atacama checks all registered plugins. If the URL matches your plugin's pattern, Atacama cancels the default download behavior and hands full control over to your plugin!

### How to trigger this template:
1. Make sure this plugin is installed and enabled.
2. Click the **`+`** (Add) button in the Atacama sidebar.
3. Paste the following dummy URL: `https://atacama.com/template`
4. Press Enter or click Submit. You will instantly see the plugin's custom modal UI pop up instead of the standard download screen!

---

## 🛠️ Exploring the API Capabilities

This template utilizes a specific subset of APIs designed for seamless UI and workflow injection.

### 🔗 URL Interception (`registerUrlInterceptor`)
```javascript
window.AtacamaAPI.ui.registerUrlInterceptor(/atacama\.com\/template/, async (url) => {
    // Your custom logic here
});
```
This is the core of the plugin. You provide a **Regex pattern**, and a **Callback function**. When a matched URL is pasted, your callback is executed and provided with the exact URL string the user inputted.

### 🖥️ Native UI Components (`createCustomDropdown`)
To maintain visual consistency with Atacama, this template demonstrates how to inject Atacama's native Svelte components directly into raw HTML.
```javascript
const actionCtrl = window.AtacamaAPI.ui.createCustomDropdown(
    document.getElementById('my-dropdown-container'), // Target DOM element
    [
        { value: 'mp4', label: 'Video (MP4)' },
        { value: 'mp3', label: 'Audio (MP3)' }
    ], // Options
    'mp4', // Default Value
    (val) => console.log("User selected:", val) // On Change Callback
);
```

### 🎨 Tailwind CSS & UI Styling
This template injects a massive raw HTML string containing a beautiful, responsive, and dark-mode compatible Modal. 
Because the HTML is injected directly into Atacama's DOM, you have **full access** to Atacama's entire Tailwind CSS configuration! 
- Use `text-surface-900 dark:text-surface-100` for standard text that adapts to themes.
- Use `bg-white/60 dark:bg-surface-900/60 backdrop-blur-2xl` for premium glassmorphism effects.
- Use `text-primary-500` for the brand's main accent color.

**Custom Styles (`style.css`)**: 
If you need custom CSS classes or want to bundle your own Tailwind output (for classes not used natively by Atacama), simply include a `style.css` file in your plugin folder. Atacama automatically detects and injects this CSS when your plugin is loaded.

---

## 🚀 Getting Started

1. **Copy** this entire folder and rename it to your desired plugin ID.
2. Update the `id` and `name` in `manifest.json`.
3. Open `index.js` and change the Regex pattern in `registerUrlInterceptor` to match the website your plugin targets (e.g., `/(youtube\.com|youtu\.be)/`).
4. Modify the `modalHtml` string to design your own custom interface.
5. Replace the dummy execution logic (`btnExecute.onclick`) with your actual core logic (for example, utilizing `window.AtacamaAPI.services.download(url)` to send tasks to Aria2, or running a custom script).
