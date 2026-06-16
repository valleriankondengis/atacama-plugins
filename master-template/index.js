// Master Template Plugin for Atacama
// This plugin intercepts URLs matching "atacama.com/template" and shows a demo modal.
console.log("[Master Template] Plugin initializing...");

if (window.AtacamaAPI && window.AtacamaAPI.ui) {
    window.AtacamaAPI.ui.registerUrlInterceptor(/atacama\.com\/template/, async (url) => {
        console.log("[Master Template] Intercepted URL:", url);

        // 1. Create Modal UI
        const modalId = 'template-modal-' + Date.now();
        const styleUrl = await window.AtacamaAPI.system.getPluginAssetUrl('master-template', 'style.css') + '?t=' + Date.now();
        const modalHtml = `
            <link rel="stylesheet" href="${styleUrl}">
            <div id="${modalId}" class="fixed inset-0 z-50 flex items-center justify-center bg-surface-950/60 backdrop-blur-md p-4 overflow-y-auto">
                <div id="${modalId}-box" class="w-full max-w-md transition-all duration-300 rounded-3xl border border-surface-200 bg-white/60 p-6 backdrop-blur-2xl dark:border-white/5 dark:bg-surface-900/60 shadow-xl flex flex-col gap-4 my-auto">
                    <h3 class="text-xl font-semibold text-surface-900 dark:text-surface-100">Master Template Plugin</h3>
                    
                    <!-- Pre-Fetch UI -->
                    <div id="${modalId}-prefetch" class="flex flex-col gap-4">
                        <div class="flex items-center justify-between p-4 border border-surface-200 dark:border-white/10 rounded-2xl bg-white/50 dark:bg-black/20">
                            <div>
                                <label class="text-sm font-medium text-surface-900 dark:text-surface-100">Fetch Multiple Items</label>
                                <p class="text-xs text-surface-500 dark:text-surface-400">Load all items from the source</p>
                            </div>
                            <button type="button" id="${modalId}-multi-toggle" class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none bg-surface-200 dark:bg-surface-800">
                                <span class="sr-only">Toggle Multiple Items</span>
                                <span id="${modalId}-toggle-knob" class="inline-block h-5 w-5 transform rounded-full bg-white ring-0 transition duration-200 ease-in-out translate-x-0.5 dark:bg-surface-400"></span>
                            </button>
                        </div>
                        <button id="${modalId}-btn-fetch" class="w-full rounded-2xl px-5 py-3 text-sm font-semibold bg-primary-500 text-primary-foreground transition-all hover:bg-primary-600 shadow-lg cursor-pointer">Fetch Data</button>
                        <button id="${modalId}-close-prefetch" class="w-full rounded-2xl px-5 py-3 text-sm font-medium text-surface-700 transition-colors hover:bg-surface-200 dark:text-surface-300 dark:hover:bg-surface-800 cursor-pointer">Cancel</button>
                    </div>

                    <p id="${modalId}-status" class="text-sm text-surface-600 dark:text-surface-400" style="display: none;">Fetching data... Please wait.</p>
                    
                    <div id="${modalId}-content" style="display: none;" class="flex flex-col gap-5">
                        
                        <!-- Dynamic Title -->
                        <div class="flex flex-col border-b border-surface-200 dark:border-white/10 pb-3">
                            <h4 id="${modalId}-title" class="text-lg font-semibold text-surface-900 dark:text-surface-100 line-clamp-2 leading-snug">Item Title</h4>
                            <span id="${modalId}-subtitle" class="text-xs text-surface-500 mt-1"></span>
                        </div>

                        <div class="flex flex-col md:flex-row gap-6 w-full">
                            <!-- List Selection UI (Hidden by default) -->
                            <div id="${modalId}-list-container" style="display: none;" class="flex-col gap-2 flex-1 min-w-[320px] max-w-full">
                                <div class="flex items-center justify-between border-b border-surface-200 dark:border-white/10 pb-2 mb-1">
                                    <span class="text-xs font-semibold uppercase tracking-wider">Select Items</span>
                                    <button id="${modalId}-btn-toggle-all" class="text-xs text-primary-500 hover:text-primary-600 font-medium cursor-pointer">Deselect All</button>
                                </div>
                                <div id="${modalId}-item-list" class="flex flex-col gap-2 max-h-[50vh] overflow-y-auto pr-2 rounded-2xl bg-white/50 dark:bg-surface-900/50 p-2 border border-surface-200 dark:border-white/5"></div>
                            </div>
                            
                            <!-- Settings UI -->
                            <div class="flex flex-col gap-3 flex-1 min-w-[280px]">
                                <label class="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider">Dummy Feature 1</label>
                                <div id="${modalId}-action-type"></div>

                                <div id="${modalId}-options-section" class="flex flex-col gap-3 border-t border-surface-200 dark:border-white/10 pt-3">
                                    <div>
                                        <label class="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider block mb-1">Dummy Feature 2</label>
                                        <div id="${modalId}-format"></div>
                                    </div>
                                    <div>
                                        <label class="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider block mb-1">Dummy Feature 3</label>
                                        <div id="${modalId}-quality"></div>
                                    </div>
                                </div>

                                <div class="mt-auto pt-4 flex flex-col gap-2">
                                    <button id="${modalId}-execute" class="w-full rounded-2xl px-5 py-3.5 text-sm font-semibold bg-primary-500 text-primary-foreground transition-all hover:bg-primary-600 active:scale-95 shadow-lg cursor-pointer">Execute</button>
                                    <button id="${modalId}-close-content" class="w-full rounded-2xl px-5 py-3 text-sm font-medium text-surface-700 transition-colors hover:bg-surface-200 dark:text-surface-300 dark:hover:bg-surface-800 cursor-pointer">Cancel</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);

        const modalEl = document.getElementById(modalId);
        const prefetchEl = document.getElementById(`${modalId}-prefetch`);
        const multiToggle = document.getElementById(`${modalId}-multi-toggle`);
        const toggleKnob = document.getElementById(`${modalId}-toggle-knob`);
        const btnFetch = document.getElementById(`${modalId}-btn-fetch`);
        const statusEl = document.getElementById(`${modalId}-status`);
        const contentEl = document.getElementById(`${modalId}-content`);
        const titleEl = document.getElementById(`${modalId}-title`);
        const subtitleEl = document.getElementById(`${modalId}-subtitle`);
        const listContainerEl = document.getElementById(`${modalId}-list-container`);
        const itemListEl = document.getElementById(`${modalId}-item-list`);
        const btnToggleAll = document.getElementById(`${modalId}-btn-toggle-all`);
        const optionsSection = document.getElementById(`${modalId}-options-section`);
        const btnExecute = document.getElementById(`${modalId}-execute`);
        const btnClosePrefetch = document.getElementById(`${modalId}-close-prefetch`);
        const btnCloseContent = document.getElementById(`${modalId}-close-content`);

        const closeModal = () => modalEl.remove();
        btnClosePrefetch.onclick = closeModal;
        btnCloseContent.onclick = closeModal;

        let actionType = 'process';
        let outputFormat = 'json';
        let qualityPreset = 'high';

        // UI Interactions using CustomDropdown
        const actionCtrl = window.AtacamaAPI.ui.createCustomDropdown(
            document.getElementById(`${modalId}-action-type`),
            [{ value: 'process', label: 'Dummy Option 1' }, { value: 'export', label: 'Dummy Option 2' }],
            actionType,
            (val) => {
                actionType = val;
                optionsSection.style.display = val === 'export' ? 'none' : 'flex';
            }
        );

        const formatCtrl = window.AtacamaAPI.ui.createCustomDropdown(
            document.getElementById(`${modalId}-format`),
            [{ value: 'json', label: 'Dummy Format 1' }, { value: 'csv', label: 'Dummy Format 2' }, { value: 'xml', label: 'Dummy Format 3' }],
            outputFormat,
            (val) => outputFormat = val
        );

        const qualityCtrl = window.AtacamaAPI.ui.createCustomDropdown(
            document.getElementById(`${modalId}-quality`),
            [
                { value: 'high', label: 'Dummy Quality 1' },
                { value: 'medium', label: 'Dummy Quality 2' },
                { value: 'low', label: 'Dummy Quality 3' }
            ],
            qualityPreset,
            (val) => qualityPreset = val
        );

        let isMultiChecked = false;

        // Toggle Animation Logic
        multiToggle.addEventListener('click', () => {
            isMultiChecked = !isMultiChecked;
            if (isMultiChecked) {
                multiToggle.classList.remove('bg-surface-200', 'dark:bg-surface-800');
                multiToggle.classList.add('bg-primary-500');
                toggleKnob.classList.remove('translate-x-0.5', 'dark:bg-surface-400');
                toggleKnob.classList.add('translate-x-5.5', 'dark:bg-surface-900');
            } else {
                multiToggle.classList.remove('bg-primary-500');
                multiToggle.classList.add('bg-surface-200', 'dark:bg-surface-800');
                toggleKnob.classList.remove('translate-x-5.5', 'dark:bg-surface-900');
                toggleKnob.classList.add('translate-x-0.5', 'dark:bg-surface-400');
            }
        });

        // Dummy data items
        const dummyItems = [
            { title: 'Dummy Data 1.wav', size: '2.4 MB', duration: '12 sec' },
            { title: 'Dummy Data 2.pdf', size: '8.1 MB', duration: '50 pages' },
            { title: 'Dummy Data 3.zip', size: '156 MB', duration: '342 files' },
            { title: 'Dummy Data 4.wav', size: '45 MB', duration: '3:24' },
            { title: 'Dummy Data 5.pptx', size: '12 MB', duration: '28 slides' },
            { title: 'Dummy Data 6.tar.gz', size: '3.7 MB', duration: '127 files' },
            { title: 'Dummy Data 7.mp4', size: '230 MB', duration: '5:12' },
            { title: 'Dummy Data 8.xlsx', size: '1.2 MB', duration: '15 sheets' }
        ];

        btnFetch.onclick = async () => {
            const isMulti = isMultiChecked;
            prefetchEl.style.display = 'none';
            statusEl.style.display = 'block';

            // Simulate a loading delay (replace with real API call)
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Populate Title
            if (isMulti) {
                titleEl.innerText = 'Template Collection Bundle';
                subtitleEl.innerText = `Collection \u2022 ${dummyItems.length} items`;
            } else {
                titleEl.innerText = dummyItems[0].title;
                subtitleEl.innerText = `Single Item \u2022 ${dummyItems[0].size}`;
            }

            // Populate List Selection UI if multiple
            if (isMulti) {
                const boxEl = document.getElementById(`${modalId}-box`);
                boxEl.classList.remove('max-w-md');
                boxEl.classList.add('max-w-4xl');

                listContainerEl.style.display = 'flex';

                itemListEl.innerHTML = dummyItems.map((item, i) => `
                    <label class="flex items-start gap-3 p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 cursor-pointer transition-colors border border-transparent hover:border-surface-200 dark:hover:border-surface-700">
                        <input type="checkbox" class="${modalId}-item-checkbox w-4 h-4 mt-1 rounded border-surface-300 text-primary-600 focus:ring-primary-600 cursor-pointer" value="${i}" checked>
                        <div class="flex flex-col">
                            <span class="text-sm font-medium text-surface-900 dark:text-surface-100 line-clamp-2">${item.title}</span>
                            <span class="text-xs text-surface-500 mt-0.5">${item.size} \u2022 ${item.duration}</span>
                        </div>
                    </label>
                `).join('');

                // Handle Toggle All
                let allSelected = true;
                btnToggleAll.onclick = () => {
                    allSelected = !allSelected;
                    const checkboxes = document.querySelectorAll(`.${modalId}-item-checkbox`);
                    checkboxes.forEach(cb => cb.checked = allSelected);
                    btnToggleAll.innerText = allSelected ? 'Deselect All' : 'Select All';
                };
            } else {
                listContainerEl.style.display = 'none';
            }

            statusEl.style.display = 'none';
            contentEl.style.display = 'flex';

            // Handle Execute
            btnExecute.onclick = async () => {
                let selectedIndices = [];
                if (isMulti) {
                    const checkboxes = document.querySelectorAll(`.${modalId}-item-checkbox`);
                    checkboxes.forEach(cb => {
                        if (cb.checked) selectedIndices.push(parseInt(cb.value));
                    });
                } else {
                    selectedIndices = [0];
                }

                if (selectedIndices.length === 0) {
                    alert("Please select at least one item.");
                    return;
                }

                const selectedItems = selectedIndices.map(i => dummyItems[i]);
                const summary = selectedItems.map(item => item.title).join(', ');

                alert(`Executing action: ${actionType}\nFormat: ${outputFormat}\nQuality: ${qualityPreset}\n\nSelected ${selectedItems.length} item(s):\n${summary}\n\n(This is a dummy action from the template plugin)`);
                closeModal();
            };
        };
    });

    console.log("[Master Template] URL interceptor registered for atacama.com/template");
} else {
    console.warn("[Master Template] AtacamaAPI not available. Plugin will not load.");
}
