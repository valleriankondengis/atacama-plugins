const PLUGIN_ID = 'master-template-v2';

async function initPlugin() {
    console.log(`[${PLUGIN_ID}] Initializing...`);
    if (!window.AtacamaAPI || !window.AtacamaAPI.ui) {
        console.warn(`[${PLUGIN_ID}] API not available.`);
        return;
    }

    try {
        // Fetch the external HTML layout for our page
        const pageUrl = await window.AtacamaAPI.system.getPluginAssetUrl(PLUGIN_ID, 'page.html');
        const response = await fetch(pageUrl);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch page.html: ${response.status}`);
        }
        
        const htmlContent = await response.text();
        const iconUrl = await window.AtacamaAPI.system.getPluginAssetUrl(PLUGIN_ID, 'icon.svg');
        
        // Register the full page view in the Sidebar with lifecycle hooks
        window.AtacamaAPI.ui.registerPageView(
            PLUGIN_ID, 
            iconUrl, 
            'Master Template V2 Dashboard', 
            htmlContent,
            {
                onMount: (container) => {
                    console.log(`[${PLUGIN_ID}] Page Mounted! DOM is ready.`);
                    
                    // Inject the native SVG icon into the header!
                    const iconContainer = container.querySelector('#plugin-header-icon');
                    if (iconContainer) {
                        iconContainer.innerHTML = window.AtacamaAPI.ui.createIconHtml(iconUrl, 'w-8 h-8');
                    }

                    // You can now attach event listeners directly to the DOM
                    const btn = container.querySelector('button');
                    if (btn) {
                        btn.onclick = () => alert("Hello from the efficient lifecycle hook!");
                    }
                },
                onUnmount: () => {
                    console.log(`[${PLUGIN_ID}] Page Unmounted! Clean up your intervals/listeners here.`);
                }
            }
        );
        console.log(`[${PLUGIN_ID}] Page view registered successfully.`);
    } catch (e) {
        console.error(`[${PLUGIN_ID}] Failed to initialize page view:`, e);
    }
}

initPlugin();
