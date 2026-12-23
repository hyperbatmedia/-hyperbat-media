// Fichier: src/components/Sidebar/sidebar.constants.ts

/**
 * IDs des boutons spéciaux affichés en haut de la sidebar
 */
export const TOP_BUTTON_IDS = ['all', 'tools', 'tutorials', 'main-themes', 'other-themes'] as const;

/**
 * Palette de couleurs de la sidebar
 */
export const SIDEBAR_COLORS = {
  primary: '#3d7be0',           // Orange principal
  primaryLight: '#5590ee',      // Orange clair
  primaryGold: '#62b4ff',       // Or (aussi utilisé pour les headers et sections)
  discord: '#5865F2',           // Bleu Discord
  discordHover: '#4752C4',      // Bleu Discord hover
  arrm: '#0091bd',              // Bleu ARRM
  arrmBg: '#eab308',            // Jaune fond ARRM (yellow-500)
  arrmBgHover: '#ca8a04',       // Jaune hover ARRM (yellow-600)
} as const;

/**
 * Configuration du scroll
 */
export const SCROLL_CONFIG = {
  /** Hauteur max de la sidebar quand des sections sont ouvertes */
  maxHeight: '88vh',
  /** Largeur de la scrollbar personnalisée */
  scrollbarWidth: '8px',
} as const;

/**
 * Styles CSS pour la scrollbar personnalisée
 * - webkit : Chrome, Edge, Opera
 * - standard : Firefox (scrollbar-color + scrollbar-width)
 */
export const SCROLLBAR_STYLES = `
  /* ── Chrome / Edge / Opera (webkit) ── */
  .custom-scrollbar::-webkit-scrollbar {
    width: ${SCROLL_CONFIG.scrollbarWidth};
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #14233b;
    border-radius: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: ${SIDEBAR_COLORS.primary};
    border-radius: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: ${SIDEBAR_COLORS.primaryLight};
  }

  /* ── Firefox (standard W3C) ── */
  /* scrollbar-color: couleur-du-pouce couleur-du-rail */
  .custom-scrollbar {
    scrollbar-width: thin;
    scrollbar-color: ${SIDEBAR_COLORS.primary} #14233b;
    /* Réserve toujours la place de la scrollbar (même quand elle n'est pas
       nécessaire) pour que les chevrons/lignes ne se retrouvent jamais
       chevauchés par la barre au moment où elle apparaît. */
    scrollbar-gutter: stable;
  }
`;

/**
 * Styles CSS pour les animations de la sidebar
 * - Transitions smooth pour l'ouverture/fermeture des sections
 * - Rotation des chevrons
 */
export const ANIMATION_STYLES = `
  .sidebar-section-content {
    overflow: hidden;
    transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s;
  }
  .sidebar-section-content.open {
    max-height: 2000px;
    opacity: 1;
  }
  .sidebar-section-content.closed {
    max-height: 0;
    opacity: 0;
  }
  .chevron-icon {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .chevron-icon.open {
    transform: rotate(0deg);
  }
  .chevron-icon.closed {
    transform: rotate(-90deg);
  }
`;

/**
 * Styles combinés pour injection dans le composant
 */
export const SIDEBAR_INLINE_STYLES = SCROLLBAR_STYLES + ANIMATION_STYLES;

/** Accent unique des lignes de la barre latérale (remplace l'ancienne palette par console). */
export const SYSTEM_ACCENT = {
  bg: '#3d7be0',
  border: '#3d7be0',
  selectedText: '#FFFFFF',
  unselectedText: undefined as string | undefined,
  chevronColor: '#9db0d0',
} as const;
