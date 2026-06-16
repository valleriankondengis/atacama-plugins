# 🧩 Atacama Plugin: Master Template V2

Welcome to **Master Template V2**! This is a fully-featured, production-ready plugin template designed specifically for Atacama. 

This template is built to be **cloned, modified, and expanded**. It demonstrates the complete lifecycle of an Atacama plugin, including custom dashboard injection, dedicated settings panels, native UI component rendering, and dynamic asset management.

**Key Feature Highlight:** 
Plugins built using this template can automatically inject their own icon into Atacama's main **Sidebar**. When the user clicks the sidebar icon, the plugin will be natively rendered as a full-page view, supported entirely by SvelteKit's dynamic routing engine at `src/routes/plugin/[id]/+page.svelte`.

---

## 📂 File Structure

- `manifest.json` - The core metadata describing your plugin (Name, Version, ID, etc.).
- `index.js` - The main entry point executed silently by Atacama in the background.
- `page.html` - The custom HTML injected into Atacama's main SvelteKit router.
- `settings.html` - The dedicated configuration panel injected into Atacama's native Modal.
- `icon.svg` - A demonstrative SVG icon that automatically adapts to Atacama's light/dark themes.
- `style.css` - Custom CSS bundled specifically for this plugin. Atacama automatically detects and injects this file to ensure your designs render perfectly.

---

## 🛠️ Exploring the API Capabilities

Atacama exposes a powerful `window.AtacamaAPI` object to all plugins. Here is a detailed breakdown of the APIs utilized in this template and how you can harness them.

### 🎨 UI & Interface APIs (`window.AtacamaAPI.ui`)

These APIs allow your plugin to interact directly with Atacama's Svelte DOM without needing `iframes` or complex sandboxes.

#### 1. Page View Registration
```javascript
window.AtacamaAPI.ui.registerPageView(pluginId, iconUrl, tooltip, htmlString, options)
```
Used in `index.js`, this function creates a brand new route `/plugin/[your-id]` in the main application. It also automatically injects a navigation icon into the main Sidebar. The `options` parameter exposes `onMount` and `onUnmount` lifecycle hooks to manage your JavaScript efficiently when the user enters/leaves your page.

#### 2. Native Icon Injection (Smart SVG Masking)
```javascript
const iconHtml = window.AtacamaAPI.ui.createIconHtml(iconUrl, 'w-24 h-24 text-surface-900 dark:text-surface-100');
```
This is one of Atacama's most powerful visual APIs. Instead of using a static `<img>` tag that clashes with dark/light themes, `createIconHtml` detects if your asset is an `.svg` and generates a complex CSS `-webkit-mask-image` wrapper.
- **How to use it:** Pass your SVG URL and a Tailwind CSS string containing `text-` colors. The SVG will instantly inherit the color and dynamically switch between Light and Dark mode seamlessly!
- **Example:** Check `settings.html` inside the "About" tab logic to see how we render the plugin's native-looking puzzle icon.

#### 3. Native Form Components
To make your `settings.html` look like it belongs in Atacama, we provide native Svelte form components that you can mount into any `div`.
- **Dropdowns:** 
  ```javascript
  const dropdown = window.AtacamaAPI.ui.createCustomDropdown(targetDiv, optionsArray, initialValue, onChangeCallback);
  ```
- **Number Inputs:** 
  ```javascript
  const numInput = window.AtacamaAPI.ui.createCustomNumberInput(targetDiv, initialValue, { min, max }, onChangeCallback);
  ```
*(Remember to call `.destroy()` on these instances using `window.AtacamaAPI.ui.onClosePluginSettings` to prevent memory leaks).*

---

### ⚙️ System & Backend APIs (`window.AtacamaAPI.system`)

These APIs bridge the gap between your frontend HTML and Atacama's Rust (Tauri) backend.

#### 1. Asset Management
```javascript
const url = await window.AtacamaAPI.system.getPluginAssetUrl('my-plugin', 'icon.svg');
```
Because plugins live outside the standard web server, you cannot use relative paths like `./icon.svg`. You must use this API to convert local filesystem paths into secure `asset://` URLs that the browser can render.

#### 2. Configuration & State
```javascript
// Read settings
const config = await window.AtacamaAPI.system.readPluginConfig('my-plugin');

// Save settings
await window.AtacamaAPI.system.savePluginConfig('my-plugin', { customSetting: true });
```
Atacama provides a built-in JSON key-value store for every plugin. You do not need to manage your own save files or `localStorage`. Read your config on initialization, and save it when the user clicks the save button in `settings.html`.

#### 3. Manifest Reading
```javascript
const manifest = await window.AtacamaAPI.system.readPluginManifest('my-plugin');
```
Reads the `manifest.json` from the disk. Highly useful for displaying your plugin's Name, Version, and Author inside your `settings.html` About page.

#### 4. OS Integration
```javascript
window.AtacamaAPI.system.openUrl('https://example.com');
```
Bypasses browser restrictions to open links in the user's default OS web browser.

---

## 🚀 Getting Started

1. **Copy** this entire folder and rename it to your desired plugin ID.
2. Update the `id` and `name` in `manifest.json`.
3. Update `const PLUGIN_ID` in `index.js` and `settings.html`.
4. Delete all the dummy logic and start injecting your own HTML, styling with Tailwind CSS, and writing your business logic!
