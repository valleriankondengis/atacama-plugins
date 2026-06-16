# Atacama Plugins 🧩

Official and community-developed plugins for [Atacama Download Manager](https://github.com/valleriankondengis/atacama). 

This repository contains a collection of extensions and integrations designed to enhance the capabilities of Atacama. Plugins can directly interact with the application's DOM, API, and Tauri filesystem backend using Atacama's Direct Injection architecture.

---

## 🚀 Available Plugins

- **[Master Template (`master-template`)](./master-template/)**: A foundational plugin template designed specifically for Atacama. This V1 template focuses entirely on **URL Interception** and **Custom Modals**. It is the perfect starting point if you want to build a plugin that catches specific links (like custom domains) and displays a specialized download interface.
- **[Master Template V2 (`master-template-v2`)](./master-template-v2/)**: A fully-featured, production-ready plugin template built to be cloned, modified, and expanded. It demonstrates custom dashboard injection, dedicated settings panels, native UI component rendering, and dynamic asset management. Plugins built using this template automatically inject their icon into Atacama's main **Sidebar** and render natively as a full-page view supported entirely by SvelteKit's dynamic routing engine at `src/routes/plugin/[id]/+page.svelte`.

---

## 🛠️ Developing Your Own Plugin

Interested in building your own plugin? Atacama's architecture makes it incredibly easy to create powerful extensions using basic web technologies (HTML, CSS, JS).

You can find the comprehensive Plugin Development API Documentation in the main Atacama repository:
👉 **[Atacama Plugin API Reference](https://github.com/valleriankondengis/atacama/blob/main/documentations/API.md)**

### Quick Start
1. Check out the `master-template` in this repository for a boilerplate setup.
2. Read the official [Plugins Architecture Guide](https://github.com/valleriankondengis/atacama/blob/main/documentations/PLUGINS.md).
3. Create a folder with your `manifest.json`, inject your UI, and you are ready to go!

---

## 🔒 Security Warning

Atacama plugins have unrestricted access to the application's local APIs, including file system access and process spawning via the Rust backend. **Never install plugins from untrusted sources.** Always review the source code of a plugin before loading it into your download manager.

---

<p align="center">
  Built with ❤️ for <b><a href="https://github.com/valleriankondengis/atacama">Atacama</a></b>
</p>
