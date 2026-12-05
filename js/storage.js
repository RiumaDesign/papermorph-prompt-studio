/**
 * Riuma.toolsYT - LocalStorage & Import/Export Manager
 * Ensures zero data loss, offline readiness, and portable backups.
 */

const STORAGE_KEYS = {
  PLAN_ITEMS: "riuma_papermorph_plan_items",
  TEMPLATES: "riuma_papermorph_templates",
  ACTIVE_SERIES: "riuma_papermorph_active_series"
};

const StorageManager = {
  /**
   * Load plan items or initialize with curated 30-day defaults
   */
  getPlanItems() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PLAN_ITEMS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Error reading plan items from localStorage:", e);
    }
    // Default fallback
    this.savePlanItems(INITIAL_30_DAYS);
    return JSON.parse(JSON.stringify(INITIAL_30_DAYS));
  },

  /**
   * Save plan items to localStorage
   */
  savePlanItems(items) {
    try {
      localStorage.setItem(STORAGE_KEYS.PLAN_ITEMS, JSON.stringify(items));
    } catch (e) {
      console.error("Error saving plan items:", e);
    }
  },

  /**
   * Load custom prompt templates or initialize with defaults
   */
  getTemplates() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Error reading templates from localStorage:", e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_TEMPLATES));
  },

  /**
   * Save custom prompt templates
   */
  saveTemplates(templates) {
    try {
      localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates));
    } catch (e) {
      console.error("Error saving templates:", e);
    }
  },

  /**
   * Reset all plan items back to the curated 30 days
   */
  resetPlanItems() {
    this.savePlanItems(INITIAL_30_DAYS);
    return JSON.parse(JSON.stringify(INITIAL_30_DAYS));
  },

  /**
   * Export all data as a downloadable JSON backup
   */
  exportData() {
    const data = {
      app: "Riuma.toolsYT",
      edition: "PaperMorph",
      exportDate: new Date().toISOString(),
      templates: this.getTemplates(),
      planItems: this.getPlanItems()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStr = new Date().toISOString().split("T")[0];
    link.href = url;
    link.download = `riuma_toolsyt_papermorph_backup_${dateStr}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  /**
   * Import data from a JSON file
   */
  importData(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Invalid backup format");
      }

      if (parsed.templates && typeof parsed.templates === "object") {
        this.saveTemplates(parsed.templates);
      }

      if (parsed.planItems && Array.isArray(parsed.planItems)) {
        this.savePlanItems(parsed.planItems);
      }

      return { success: true, count: parsed.planItems ? parsed.planItems.length : 0 };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }
};
