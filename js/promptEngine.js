/**
 * Riuma.toolsYT - Dynamic Prompt Engine
 * Handles slot replacement, physical construction timeline interpolation,
 * and YouTube Shorts metadata generation.
 */

const PromptEngine = {
  /**
   * Replace all slots with user configured parameters
   */
  interpolate(template, params) {
    if (!template) return "";
    let result = template;
    
    // Normalize parameters
    const objectRaw = params.object || "Cat";
    const objectLower = objectRaw.toLowerCase().replace(/^(cute|chubby|geometric|fluffy|baby|majestic|sleepy|vintage|retro|ancient|classic|cyberpunk)\s+/i, "");
    const emoji = params.emoji || "✨";
    const series = params.series || "Animals";
    const colors = params.colors || "black, white, and light-gray";
    const parts = params.parts || "* geometric head\n* two pointed ears\n* white face\n* small geometric nose\n* simple dark eyes\n* compact body\n* four paws\n* curled tail";
    const summary = params.summary || "head, body, legs, and tail";
    const material = params.material || "Real cardstock paper texture, realistic paper thickness, sharp folded edges, visible crease lines, small connecting tabs";
    const lighting = params.lighting || "clean white studio table, soft diffused lighting, realistic shadows, crisp focus, minimal background";

    // Replacement map
    const replacements = {
      "{OBJECT}": objectRaw,
      "{OBJECT_LOWER}": objectLower,
      "{OBJECT_COLORS}": colors,
      "{OBJECT_PARTS}": parts,
      "{OBJECT_SUMMARY}": summary,
      "{EMOJI}": emoji,
      "{SERIES}": series,
      "{MATERIAL}": material,
      "{LIGHTING}": lighting
    };

    for (const [slot, value] of Object.entries(replacements)) {
      result = result.split(slot).join(value);
    }

    return result.trim();
  },

  /**
   * Generate high CTR YouTube Shorts titles following global standards
   */
  generateTitle(objectName, emoji, formulaIndex = "1") {
    const cleanObject = objectName.trim();
    const cleanEmoji = (emoji || "").trim();

    switch (String(formulaIndex)) {
      case "2":
        return `Watch This ${cleanObject} Come to Life ${cleanEmoji}`.trim();
      case "3":
        return `8 Seconds to Build a Paper ${cleanObject} ${cleanEmoji}`.trim();
      case "4":
        return `Satisfying 3D Paper ${cleanObject} Timelapse ✨`.trim();
      case "1":
      default:
        return `Flat Paper → 3D ${cleanObject} ${cleanEmoji}`.trim();
    }
  },

  /**
   * Generate safe, clean 3-5 hashtags to avoid spamming the YouTube algorithm
   */
  generateHashtags(objectName) {
    const words = objectName.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ");
    let coreWord = words[words.length - 1] || "papercraft";
    
    if (words.includes("panda")) coreWord = "panda";
    else if (words.includes("fox")) coreWord = "fox";
    else if (words.includes("cat") || words.includes("kitten")) coreWord = "cat";
    else if (words.includes("dog") || words.includes("puppy") || words.includes("shiba")) coreWord = "dog";
    else if (words.includes("car")) coreWord = "car";
    else if (words.includes("rocket")) coreWord = "rocket";
    else if (words.includes("tower")) coreWord = "eiffeltower";
    else if (words.includes("castle")) coreWord = "castle";
    else if (words.includes("camera")) coreWord = "camera";

    return `#papercraft #${coreWord} #paperart #satisfying #shorts`;
  },

  /**
   * Generate standard English description for YouTube Shorts
   */
  generateDescription(objectName, emoji) {
    const tags = this.generateHashtags(objectName);
    return `Flat paper → adorable 3D ${objectName.toLowerCase()} ${emoji || "✨"}\nWatch this satisfying physical paper craft transform piece by piece.\n\n${tags}`;
  },

  /**
   * Build complete prompt bundle for UI display
   */
  buildBundle(params, customTemplates = {}) {
    const templates = {
      kling: customTemplates.kling || DEFAULT_TEMPLATES.kling,
      luma: customTemplates.luma || DEFAULT_TEMPLATES.luma,
      midjourney: customTemplates.midjourney || DEFAULT_TEMPLATES.midjourney,
      midjourneyFinal: customTemplates.midjourneyFinal || DEFAULT_TEMPLATES.midjourneyFinal,
      negative: customTemplates.negative || DEFAULT_TEMPLATES.negative
    };

    const title = this.generateTitle(params.object, params.emoji, params.titleFormula || "1");
    const hashtags = this.generateHashtags(params.object);
    const description = this.generateDescription(params.object, params.emoji);

    return {
      title,
      hashtags,
      description,
      klingPrompt: this.interpolate(templates.kling, params),
      lumaPrompt: this.interpolate(templates.luma, params),
      startFramePrompt: this.interpolate(templates.midjourney, params),
      revealFramePrompt: this.interpolate(templates.midjourneyFinal, params),
      negativePrompt: this.interpolate(templates.negative, params)
    };
  }
};
