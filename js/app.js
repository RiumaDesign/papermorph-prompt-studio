/**
 * Riuma.toolsYT - Main Application Controller
 * Handles UI interactions, live reactivity, Kanban pipeline, and tab navigation.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Application State
  const state = {
    currentTab: "studio",
    activeSeries: "Animals",
    currentObject: "Chubby Baby Panda",
    currentEmoji: "🐼",
    titleFormula: "1",
    activeEngine: "kling", // 'kling', 'luma', 'midjourney'
    planItems: StorageManager.getPlanItems(),
    templates: StorageManager.getTemplates()
  };

  // DOM Elements - Navigation & Global
  const navTabs = document.querySelectorAll(".tab-btn");
  const tabViews = document.querySelectorAll(".tab-view");
  const toastContainer = document.getElementById("toast-container");
  const statTotalItems = document.getElementById("stat-total-items");
  const activeSeriesBadge = document.getElementById("active-series-badge");

  // DOM Elements - Studio Panel
  const selectSeries = document.getElementById("select-series");
  const presetChipsContainer = document.getElementById("preset-chips-container");
  const inputObjectName = document.getElementById("input-object-name");
  const inputObjectEmoji = document.getElementById("input-object-emoji");
  const inputObjectColors = document.getElementById("input-object-colors");
  const inputObjectParts = document.getElementById("input-object-parts");
  const inputObjectSummary = document.getElementById("input-object-summary");
  const selectPaperTexture = document.getElementById("select-paper-texture");
  const selectTitleFormula = document.getElementById("select-title-formula");
  const btnQuickRandom = document.getElementById("btn-quick-random");
  const btnSaveAsIdea = document.getElementById("btn-save-as-idea");
  const btnResetFields = document.getElementById("btn-reset-fields");

  // DOM Elements - Studio Output
  const outputTitle = document.getElementById("output-title");
  const outputHashtags = document.getElementById("output-hashtags");
  const outputDescription = document.getElementById("output-description");
  const outputVideoPrompt = document.getElementById("output-video-prompt");
  const outputStartFrame = document.getElementById("output-start-frame");
  const outputNegativePrompt = document.getElementById("output-negative-prompt");
  const activeEngineBadge = document.getElementById("active-engine-badge");
  const engineTabBtns = document.querySelectorAll(".engine-tab-btn");

  // DOM Elements - Planner
  const filterPlannerSeries = document.getElementById("filter-planner-series");
  const plannerTableBody = document.getElementById("planner-table-body");
  const btnAddNewPlanItem = document.getElementById("btn-add-new-plan-item");
  const btnResetToDefault30 = document.getElementById("btn-reset-to-default-30");

  // DOM Elements - Pipeline Kanban
  const kanbanColumns = {
    "Idea": document.getElementById("col-Idea"),
    "Prompt Ready": document.getElementById("col-PromptReady"),
    "Rendering AI": document.getElementById("col-RenderingAI"),
    "Audio / SFX": document.getElementById("col-AudioSFX"),
    "Published": document.getElementById("col-Published")
  };
  const countBadges = {
    "Idea": document.getElementById("count-status-Idea"),
    "Prompt Ready": document.getElementById("count-status-PromptReady"),
    "Rendering AI": document.getElementById("count-status-RenderingAI"),
    "Audio / SFX": document.getElementById("count-status-AudioSFX"),
    "Published": document.getElementById("count-status-Published")
  };

  // DOM Elements - Custom Templates
  const customKlingTemplate = document.getElementById("custom-kling-template");
  const customLumaTemplate = document.getElementById("custom-luma-template");
  const customMjTemplate = document.getElementById("custom-mj-template");
  const customNegativeTemplate = document.getElementById("custom-negative-template");
  const btnSaveCustomTemplates = document.getElementById("btn-save-custom-templates");
  const btnResetTemplates = document.getElementById("btn-reset-templates");
  const saveTemplateFeedback = document.getElementById("save-template-feedback");

  // DOM Elements - Plan Item Modal
  const modalItem = document.getElementById("modal-item");
  const modalTitle = document.getElementById("modal-title");
  const modalItemId = document.getElementById("modal-item-id");
  const modalDay = document.getElementById("modal-day");
  const modalSeries = document.getElementById("modal-series");
  const modalObject = document.getElementById("modal-object");
  const modalEmoji = document.getElementById("modal-emoji");
  const modalStatus = document.getElementById("modal-status");
  const modalNotes = document.getElementById("modal-notes");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const btnModalCancel = document.getElementById("btn-modal-cancel");
  const btnModalSave = document.getElementById("btn-modal-save");

  // DOM Elements - Quick Prompt Preview Modal
  const modalQuickPrompt = document.getElementById("modal-quick-prompt");
  const quickPromptTitle = document.getElementById("quick-prompt-title");
  const quickVideoPrompt = document.getElementById("quick-video-prompt");
  const quickFirstFrame = document.getElementById("quick-first-frame");
  const quickSeoLine = document.getElementById("quick-seo-line");
  const btnCloseQuickModal = document.getElementById("btn-close-quick-modal");
  const btnQuickClose = document.getElementById("btn-quick-close");
  const btnLoadInStudio = document.getElementById("btn-load-in-studio");
  let quickPreviewActiveItem = null;

  // DOM Elements - Import/Export
  const btnExportJson = document.getElementById("btn-export-json");
  const btnImportTrigger = document.getElementById("btn-import-trigger");
  const fileImportInput = document.getElementById("file-import-input");

  // -------------------------------------------------------------
  // TOAST NOTIFICATION SYSTEM
  // -------------------------------------------------------------
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>✂️</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 250);
    }, 2400);
  }

  // -------------------------------------------------------------
  // CLIPBOARD COPY HANDLER
  // -------------------------------------------------------------
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-target]");
    if (!copyBtn) return;

    const targetId = copyBtn.getAttribute("data-copy-target");
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    const textToCopy = targetEl.value !== undefined ? targetEl.value : targetEl.textContent;
    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast("Copied to clipboard!");
      const originalText = copyBtn.textContent;
      copyBtn.textContent = "Copied! ✓";
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 1400);
    }).catch(err => {
      console.error("Failed to copy:", err);
    });
  });

  // -------------------------------------------------------------
  // NAVIGATION TAB SWITCHING
  // -------------------------------------------------------------
  function switchTab(targetTab) {
    state.currentTab = targetTab;
    navTabs.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === targetTab);
    });
    tabViews.forEach(view => {
      view.classList.toggle("active", view.id === `view-${targetTab}`);
    });

    if (targetTab === "planner") {
      renderPlannerTable();
    } else if (targetTab === "pipeline") {
      renderKanbanBoard();
    } else if (targetTab === "templates") {
      loadCustomTemplatesToForm();
    }
  }

  navTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  // -------------------------------------------------------------
  // STUDIO: PRESET CHIPS & SERIES LOGIC
  // -------------------------------------------------------------
  function renderPresetChips(seriesName) {
    presetChipsContainer.innerHTML = "";
    const presets = SERIES_PRESETS[seriesName] || [];

    if (presets.length === 0) {
      presetChipsContainer.innerHTML = `<span style="font-size: 0.8rem; color: var(--text-subtle);">Type any custom object in the fields below.</span>`;
      return;
    }

    presets.forEach(p => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `chip-btn ${state.currentObject === p.name ? "active" : ""}`;
      chip.innerHTML = `<span>${p.emoji}</span> <span>${p.name}</span>`;
      chip.addEventListener("click", () => {
        inputObjectName.value = p.name;
        inputObjectEmoji.value = p.emoji;
        if (p.colors) inputObjectColors.value = p.colors;
        if (p.parts) inputObjectParts.value = p.parts;
        if (p.summary) inputObjectSummary.value = p.summary;

        state.currentObject = p.name;
        state.currentEmoji = p.emoji;

        // Highlight chip
        document.querySelectorAll(".chip-btn").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");

        updateStudioPrompts();
      });
      presetChipsContainer.appendChild(chip);
    });
  }

  // -------------------------------------------------------------
  // STUDIO: PROMPT RE-COMPUTATION
  // -------------------------------------------------------------
  function updateStudioPrompts() {
    state.currentObject = inputObjectName.value.trim() || "Cat";
    state.currentEmoji = inputObjectEmoji.value.trim() || "🐱";
    state.activeSeries = selectSeries.value;
    state.titleFormula = selectTitleFormula.value;

    const params = {
      object: state.currentObject,
      emoji: state.currentEmoji,
      series: state.activeSeries,
      colors: inputObjectColors.value.trim() || "black, white, and light-gray",
      parts: inputObjectParts.value.trim() || "* geometric head\n* two pointed ears\n* white face\n* small geometric nose\n* simple dark eyes\n* compact body\n* four paws\n* curled tail",
      summary: inputObjectSummary.value.trim() || "head, body, legs, and tail",
      material: selectPaperTexture.value,
      titleFormula: state.titleFormula
    };

    const bundle = PromptEngine.buildBundle(params, state.templates);

    // Update Output Elements
    outputTitle.value = bundle.title;
    outputHashtags.value = bundle.hashtags;
    outputDescription.value = bundle.description;
    outputStartFrame.value = bundle.startFramePrompt;
    outputNegativePrompt.value = bundle.negativePrompt;

    // Switch video prompt according to active engine
    if (state.activeEngine === "kling") {
      outputVideoPrompt.value = bundle.klingPrompt;
      activeEngineBadge.textContent = "Kling AI Master 8s Prompt";
    } else if (state.activeEngine === "luma") {
      outputVideoPrompt.value = bundle.lumaPrompt;
      activeEngineBadge.textContent = "Luma / Runway Video Prompt";
    } else if (state.activeEngine === "midjourney") {
      outputVideoPrompt.value = bundle.startFramePrompt;
      activeEngineBadge.textContent = "Midjourney (0–2s Flat Paper)";
    } else if (state.activeEngine === "midjourney-reveal") {
      outputVideoPrompt.value = bundle.revealFramePrompt;
      activeEngineBadge.textContent = "Midjourney (6–8s Final 3D Reveal)";
    }

    // Update Quick Stats
    activeSeriesBadge.textContent = selectSeries.options[selectSeries.selectedIndex].text.split("—")[0].trim();
  }

  // Event Listeners for Live Prompt Studio Updating
  [inputObjectName, inputObjectEmoji, inputObjectColors, inputObjectParts, inputObjectSummary].forEach(input => {
    input.addEventListener("input", updateStudioPrompts);
  });

  [selectPaperTexture, selectTitleFormula].forEach(select => {
    select.addEventListener("change", updateStudioPrompts);
  });

  selectSeries.addEventListener("change", () => {
    state.activeSeries = selectSeries.value;
    renderPresetChips(state.activeSeries);

    // Default to first preset in category if available
    const presets = SERIES_PRESETS[state.activeSeries];
    if (presets && presets.length > 0) {
      inputObjectName.value = presets[0].name;
      inputObjectEmoji.value = presets[0].emoji;
      if (presets[0].colors) inputObjectColors.value = presets[0].colors;
      if (presets[0].parts) inputObjectParts.value = presets[0].parts;
      if (presets[0].summary) inputObjectSummary.value = presets[0].summary;
    }
    updateStudioPrompts();
  });

  // Engine Switch Tabs
  engineTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      engineTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeEngine = btn.getAttribute("data-engine");
      updateStudioPrompts();
    });
  });

  // Roll Random Idea
  btnQuickRandom.addEventListener("click", () => {
    const seriesKeys = ["Animals", "Vehicles", "Landmarks", "Miniatures"];
    const randomSeries = seriesKeys[Math.floor(Math.random() * seriesKeys.length)];
    const list = SERIES_PRESETS[randomSeries];
    const randomItem = list[Math.floor(Math.random() * list.length)];

    selectSeries.value = randomSeries;
    state.activeSeries = randomSeries;
    renderPresetChips(randomSeries);

    inputObjectName.value = randomItem.name;
    inputObjectEmoji.value = randomItem.emoji;
    if (randomItem.colors) inputObjectColors.value = randomItem.colors;
    if (randomItem.parts) inputObjectParts.value = randomItem.parts;
    if (randomItem.summary) inputObjectSummary.value = randomItem.summary;

    updateStudioPrompts();
    showToast(`Rolled ${randomItem.emoji} ${randomItem.name}!`);
  });

  // Reset Studio Fields
  btnResetFields.addEventListener("click", () => {
    selectSeries.value = "Animals";
    inputObjectName.value = "Cat";
    inputObjectEmoji.value = "🐱";
    inputObjectColors.value = "black, white, and light-gray";
    inputObjectParts.value = `* geometric head\n* two pointed ears\n* white face\n* small geometric nose\n* simple dark eyes\n* compact body\n* four paws\n* curled tail`;
    inputObjectSummary.value = "head, body, legs, and tail";
    selectTitleFormula.value = "1";
    renderPresetChips("Animals");
    updateStudioPrompts();
    showToast("Reset to PaperMorph Cat prompt template.");
  });

  // Save current Studio Object into 30-Day Plan
  btnSaveAsIdea.addEventListener("click", () => {
    const nextDay = state.planItems.length > 0 ? Math.max(...state.planItems.map(i => i.day)) + 1 : 1;
    const newItem = {
      id: "pm-" + Date.now().toString(36),
      day: nextDay,
      series: state.activeSeries,
      object: state.currentObject,
      emoji: state.currentEmoji,
      status: "Prompt Ready",
      notes: "Added from Prompt Studio."
    };

    state.planItems.push(newItem);
    StorageManager.savePlanItems(state.planItems);
    updateHeaderStats();
    showToast(`Added Day ${newItem.day}: ${newItem.emoji} ${newItem.object} to Planner!`);
  });

  // -------------------------------------------------------------
  // TAB 2: PLANNER TABLE LOGIC
  // -------------------------------------------------------------
  function renderPlannerTable() {
    const filter = filterPlannerSeries.value;
    const filteredItems = filter === "ALL" 
      ? state.planItems 
      : state.planItems.filter(i => i.series === filter);

    // Sort by day ascending
    filteredItems.sort((a, b) => a.day - b.day);

    plannerTableBody.innerHTML = "";

    if (filteredItems.length === 0) {
      plannerTableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-subtle); padding: 30px;">No items found for this series. Click "+ Add Custom Day" to create one.</td></tr>`;
      return;
    }

    filteredItems.forEach(item => {
      const title = PromptEngine.generateTitle(item.object, item.emoji, "1");
      const statusClass = `status-${item.status.replace(/[^a-zA-Z]/g, "")}`;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td><span class="day-badge">Day ${item.day}</span></td>
        <td><span class="series-badge ${item.series}">${item.series}</span></td>
        <td><strong>${item.emoji} ${item.object}</strong></td>
        <td><span style="color: #cbd5e1;">${title}</span></td>
        <td><span class="status-pill ${statusClass}">${item.status}</span></td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost-sm btn-action-prompt" data-id="${item.id}" title="View Generated Prompt">⚡ Prompt</button>
            <button class="btn btn-ghost-sm btn-action-edit" data-id="${item.id}" title="Edit Day">✏️</button>
            <button class="btn btn-ghost-sm btn-action-delete" data-id="${item.id}" title="Delete Day" style="color: var(--accent-rose);">🗑️</button>
          </div>
        </td>
      `;
      plannerTableBody.appendChild(row);
    });
  }

  filterPlannerSeries.addEventListener("change", renderPlannerTable);

  // Table Action Delegates
  plannerTableBody.addEventListener("click", (e) => {
    const promptBtn = e.target.closest(".btn-action-prompt");
    const editBtn = e.target.closest(".btn-action-edit");
    const deleteBtn = e.target.closest(".btn-action-delete");

    if (promptBtn) {
      const id = promptBtn.getAttribute("data-id");
      const item = state.planItems.find(i => i.id === id);
      if (item) openQuickPromptModal(item);
    } else if (editBtn) {
      const id = editBtn.getAttribute("data-id");
      const item = state.planItems.find(i => i.id === id);
      if (item) openEditItemModal(item);
    } else if (deleteBtn) {
      const id = deleteBtn.getAttribute("data-id");
      if (confirm("Are you sure you want to delete this day's item?")) {
        state.planItems = state.planItems.filter(i => i.id !== id);
        StorageManager.savePlanItems(state.planItems);
        renderPlannerTable();
        updateHeaderStats();
        showToast("Day removed from planner.");
      }
    }
  });

  // Restore Default 30 Days
  btnResetToDefault30.addEventListener("click", () => {
    if (confirm("Reset planner back to the official curated 30-day PaperMorph blueprint?")) {
      state.planItems = StorageManager.resetPlanItems();
      renderPlannerTable();
      updateHeaderStats();
      showToast("Restored official 30-Day blueprint!");
    }
  });

  // -------------------------------------------------------------
  // TAB 3: KANBAN PRODUCTION PIPELINE
  // -------------------------------------------------------------
  const PIPELINE_STATUSES = ["Idea", "Prompt Ready", "Rendering AI", "Audio / SFX", "Published"];

  function renderKanbanBoard() {
    // Clear all column lists
    Object.values(kanbanColumns).forEach(col => col.innerHTML = "");

    // Count buckets
    const counts = { "Idea": 0, "Prompt Ready": 0, "Rendering AI": 0, "Audio / SFX": 0, "Published": 0 };

    // Sort items by day
    const sorted = [...state.planItems].sort((a, b) => a.day - b.day);

    sorted.forEach(item => {
      const status = item.status || "Idea";
      if (counts[status] !== undefined) counts[status]++;

      const colContainer = kanbanColumns[status];
      if (!colContainer) return;

      const card = document.createElement("div");
      card.className = "kanban-card";
      card.innerHTML = `
        <div class="card-top-row">
          <span class="day-badge">Day ${item.day}</span>
          <span class="series-badge ${item.series}" style="font-size: 0.7rem;">${item.series}</span>
        </div>
        <div class="kanban-card-title">${item.emoji} ${item.object}</div>
        <div class="kanban-card-desc">${item.notes || PromptEngine.generateTitle(item.object, item.emoji, "1")}</div>
        <div class="card-bottom-actions">
          <button class="btn-move btn-prev" data-id="${item.id}" title="Move back" ${status === "Idea" ? 'style="visibility:hidden"' : ''}>← Prev</button>
          <button class="btn-ghost-sm btn-quick-view" data-id="${item.id}">Prompts</button>
          <button class="btn-move btn-next" data-id="${item.id}" title="Advance status" ${status === "Published" ? 'style="visibility:hidden"' : ''}>Next →</button>
        </div>
      `;

      colContainer.appendChild(card);
    });

    // Update count badges
    countBadges["Idea"].textContent = counts["Idea"];
    countBadges["Prompt Ready"].textContent = counts["Prompt Ready"];
    countBadges["Rendering AI"].textContent = counts["Rendering AI"];
    countBadges["Audio / SFX"].textContent = counts["Audio / SFX"];
    countBadges["Published"].textContent = counts["Published"];
  }

  // Kanban Movement Event Delegation
  document.getElementById("kanban-board").addEventListener("click", (e) => {
    const nextBtn = e.target.closest(".btn-next");
    const prevBtn = e.target.closest(".btn-prev");
    const quickViewBtn = e.target.closest(".btn-quick-view");

    if (nextBtn) {
      const id = nextBtn.getAttribute("data-id");
      advanceItemStatus(id, 1);
    } else if (prevBtn) {
      const id = prevBtn.getAttribute("data-id");
      advanceItemStatus(id, -1);
    } else if (quickViewBtn) {
      const id = quickViewBtn.getAttribute("data-id");
      const item = state.planItems.find(i => i.id === id);
      if (item) openQuickPromptModal(item);
    }
  });

  function advanceItemStatus(itemId, direction) {
    const item = state.planItems.find(i => i.id === itemId);
    if (!item) return;

    const currentIndex = PIPELINE_STATUSES.indexOf(item.status);
    const newIndex = currentIndex + direction;

    if (newIndex >= 0 && newIndex < PIPELINE_STATUSES.length) {
      item.status = PIPELINE_STATUSES[newIndex];
      StorageManager.savePlanItems(state.planItems);
      renderKanbanBoard();
      showToast(`${item.emoji} ${item.object} moved to ${item.status}!`);
    }
  }

  // -------------------------------------------------------------
  // TAB 4: CUSTOM MASTER PROMPT FORMULAS
  // -------------------------------------------------------------
  function loadCustomTemplatesToForm() {
    customKlingTemplate.value = state.templates.kling || DEFAULT_TEMPLATES.kling;
    customLumaTemplate.value = state.templates.luma || DEFAULT_TEMPLATES.luma;
    customMjTemplate.value = state.templates.midjourney || DEFAULT_TEMPLATES.midjourney;
    customNegativeTemplate.value = state.templates.negative || DEFAULT_TEMPLATES.negative;
  }

  btnSaveCustomTemplates.addEventListener("click", () => {
    state.templates = {
      kling: customKlingTemplate.value.trim(),
      luma: customLumaTemplate.value.trim(),
      midjourney: customMjTemplate.value.trim(),
      midjourneyFinal: DEFAULT_TEMPLATES.midjourneyFinal,
      negative: customNegativeTemplate.value.trim()
    };

    StorageManager.saveTemplates(state.templates);
    updateStudioPrompts();

    saveTemplateFeedback.textContent = "Saved! All future prompts updated.";
    setTimeout(() => { saveTemplateFeedback.textContent = ""; }, 2500);
    showToast("Master prompt formulas saved!");
  });

  btnResetTemplates.addEventListener("click", () => {
    if (confirm("Reset prompt formulas back to the official default PaperMorph blueprints?")) {
      state.templates = JSON.parse(JSON.stringify(DEFAULT_TEMPLATES));
      StorageManager.saveTemplates(state.templates);
      loadCustomTemplatesToForm();
      updateStudioPrompts();
      showToast("Reset formulas to default.");
    }
  });

  // -------------------------------------------------------------
  // MODALS: ADD / EDIT ITEM
  // -------------------------------------------------------------
  function openAddItemModal() {
    modalTitle.textContent = "Add Content Day";
    modalItemId.value = "";
    const nextDay = state.planItems.length > 0 ? Math.max(...state.planItems.map(i => i.day)) + 1 : 1;
    modalDay.value = nextDay;
    modalSeries.value = "Animals";
    modalObject.value = "";
    modalEmoji.value = "✨";
    modalStatus.value = "Idea";
    modalNotes.value = "";
    modalItem.classList.add("active");
  }

  function openEditItemModal(item) {
    modalTitle.textContent = `Edit Day ${item.day}`;
    modalItemId.value = item.id;
    modalDay.value = item.day;
    modalSeries.value = item.series;
    modalObject.value = item.object;
    modalEmoji.value = item.emoji;
    modalStatus.value = item.status;
    modalNotes.value = item.notes || "";
    modalItem.classList.add("active");
  }

  function closeModal() {
    modalItem.classList.remove("active");
  }

  btnAddNewPlanItem.addEventListener("click", openAddItemModal);
  btnCloseModal.addEventListener("click", closeModal);
  btnModalCancel.addEventListener("click", closeModal);

  btnModalSave.addEventListener("click", () => {
    const objectName = modalObject.value.trim();
    if (!objectName) {
      alert("Please provide a 3D object name.");
      return;
    }

    const id = modalItemId.value;
    const day = parseInt(modalDay.value, 10) || 1;
    const series = modalSeries.value;
    const emoji = modalEmoji.value.trim() || "✨";
    const status = modalStatus.value;
    const notes = modalNotes.value.trim();

    if (id) {
      // Edit existing
      const existing = state.planItems.find(i => i.id === id);
      if (existing) {
        existing.day = day;
        existing.series = series;
        existing.object = objectName;
        existing.emoji = emoji;
        existing.status = status;
        existing.notes = notes;
      }
    } else {
      // Add new
      const newItem = {
        id: "pm-" + Date.now().toString(36),
        day,
        series,
        object: objectName,
        emoji,
        status,
        notes
      };
      state.planItems.push(newItem);
    }

    StorageManager.savePlanItems(state.planItems);
    closeModal();
    renderPlannerTable();
    updateHeaderStats();
    showToast("Day saved successfully!");
  });

  // -------------------------------------------------------------
  // MODALS: QUICK PROMPT PREVIEW
  // -------------------------------------------------------------
  function openQuickPromptModal(item) {
    quickPreviewActiveItem = item;
    quickPromptTitle.textContent = `Prompt Preview: ${item.emoji} ${item.object} (Day ${item.day})`;

    const params = {
      object: item.object,
      emoji: item.emoji,
      series: item.series,
      material: selectPaperTexture.value,
      lighting: selectLightingSetting.value,
      motion: selectMotionStyle.value,
      titleFormula: "1"
    };

    const bundle = PromptEngine.buildBundle(params, state.templates);
    quickVideoPrompt.value = bundle.klingPrompt;
    quickFirstFrame.value = bundle.startFramePrompt;
    quickSeoLine.value = `${bundle.title} | ${bundle.hashtags}`;

    modalQuickPrompt.classList.add("active");
  }

  function closeQuickModal() {
    modalQuickPrompt.classList.remove("active");
    quickPreviewActiveItem = null;
  }

  btnCloseQuickModal.addEventListener("click", closeQuickModal);
  btnQuickClose.addEventListener("click", closeQuickModal);

  document.getElementById("btn-copy-quick-video").addEventListener("click", () => {
    navigator.clipboard.writeText(quickVideoPrompt.value).then(() => showToast("Copied Video Prompt!"));
  });
  document.getElementById("btn-copy-quick-first").addEventListener("click", () => {
    navigator.clipboard.writeText(quickFirstFrame.value).then(() => showToast("Copied First Frame Prompt!"));
  });
  document.getElementById("btn-copy-quick-title").addEventListener("click", () => {
    navigator.clipboard.writeText(quickSeoLine.value).then(() => showToast("Copied Title & Tags!"));
  });

  btnLoadInStudio.addEventListener("click", () => {
    if (quickPreviewActiveItem) {
      selectSeries.value = quickPreviewActiveItem.series;
      renderPresetChips(quickPreviewActiveItem.series);
      inputObjectName.value = quickPreviewActiveItem.object;
      inputObjectEmoji.value = quickPreviewActiveItem.emoji;
      updateStudioPrompts();
      closeQuickModal();
      switchTab("studio");
      showToast(`Loaded ${quickPreviewActiveItem.object} into Studio!`);
    }
  });

  // -------------------------------------------------------------
  // IMPORT / EXPORT DATA
  // -------------------------------------------------------------
  btnExportJson.addEventListener("click", () => {
    StorageManager.exportData();
    showToast("Downloaded JSON backup file.");
  });

  btnImportTrigger.addEventListener("click", () => {
    fileImportInput.click();
  });

  fileImportInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = StorageManager.importData(event.target.result);
      if (result.success) {
        state.planItems = StorageManager.getPlanItems();
        state.templates = StorageManager.getTemplates();
        updateHeaderStats();
        updateStudioPrompts();
        renderPlannerTable();
        renderKanbanBoard();
        loadCustomTemplatesToForm();
        showToast(`Successfully imported ${result.count} ideas!`);
      } else {
        alert("Failed to import file: " + result.error);
      }
      fileImportInput.value = "";
    };
    reader.readAsText(file);
  });

  // -------------------------------------------------------------
  // HEADER STATS
  // -------------------------------------------------------------
  function updateHeaderStats() {
    statTotalItems.textContent = `${state.planItems.length} Ideas`;
  }

  // -------------------------------------------------------------
  // INITIALIZATION
  // -------------------------------------------------------------
  renderPresetChips(state.activeSeries);
  updateStudioPrompts();
  updateHeaderStats();
  loadCustomTemplatesToForm();
});
