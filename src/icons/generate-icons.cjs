/**
 * Font Awesome Pro Icon Generator
 * 
 * This script generates TypeScript icon definitions from the FA Pro icons.json metadata.
 * Run with: node src/icons/generate-icons.cjs
 */

const fs = require('fs');
const path = require('path');

// Load the icons metadata
const iconsPath = path.join(__dirname, 'icons.json');
const icons = JSON.parse(fs.readFileSync(iconsPath, 'utf8'));

// Map from Font Awesome icon names to our camelCase export names
// Format: 'fa-icon-name': ['faIconName', 'preferredStyle']
const iconMapping = {
  // =============================================
  // Regular style icons (far) — primary style
  // =============================================
  'house': ['faHome', 'regular'],
  'chart-bar': ['faChartBar', 'regular'],
  'credit-card': ['faCreditCard', 'regular'],
  'building': ['faBuilding', 'regular'],
  'envelope': ['faEnvelope', 'regular'],
  'envelope-open-text': ['faEnvelopeOpenText', 'regular'],
  'mailbox-flag-up': ['faMailboxFlagUp', 'regular'],
  'file-lines': ['faFileText', 'regular'],
  'bookmark': ['faBookmark', 'regular'],
  'bell': ['faBell', 'regular'],
  'user': ['faUser', 'regular'],
  'file': ['faFile', 'regular'],
  'calendar': ['faCalendar', 'regular'],
  'square': ['faSquare', 'regular'],
  'circle': ['faCircle', 'regular'],
  'circle-question': ['faCircleQuestion', 'regular'],
  'clock': ['faClock', 'regular'],
  'paper-plane': ['faPaperPlane', 'regular'],
  'gear': ['faGear', 'regular'],
  'message': ['faMessage', 'regular'],
  'arrow-up-from-bracket': ['faArrowUpFromBracket', 'regular'],
  'circle-up': ['faCircleUp', 'regular'],
  'copy': ['faCopy', 'regular'],
  'tag': ['faTag', 'regular'],
  'angles-up-down': ['faAnglesUpDown', 'regular'],

  // =============================================
  // Solid style icons (fas) — primary style
  // =============================================
  'inbox': ['faInbox', 'solid'],
  'list': ['faList', 'solid'],
  'arrow-right-arrow-left': ['faArrowRightArrowLeft', 'solid'],
  'chart-line': ['faChartLine', 'solid'],
  'rotate-right': ['faRotateRight', 'solid'],
  'book-open': ['faBookOpen', 'solid'],
  'book-open-cover': ['faBookOpenCover', 'regular'],
  'chevron-down': ['faChevronDown', 'solid'],
  'chevron-up': ['faChevronUp', 'solid'],
  'chevron-left': ['faChevronLeft', 'solid'],
  'chevron-right': ['faChevronRight', 'solid'],
  'layer-group': ['faLayerGroup', 'regular'],
  'palette': ['faPalette', 'solid'],
  'font': ['faFont', 'solid'],
  'magnifying-glass': ['faMagnifyingGlass', 'solid'],
  'xmark': ['faXmark', 'solid'],
  'globe': ['faGlobe', 'regular'],
  'building-columns': ['faBuildingColumns', 'solid'],
  'circle-user': ['faUserCircle', 'solid'],
  'arrow-trend-up': ['faArrowTrendUp', 'solid'],
  'arrow-trend-down': ['faArrowTrendDown', 'solid'],
  'right-left': ['faRightLeft', 'solid'],
  'plus': ['faPlus', 'solid'],
  'ellipsis': ['faEllipsis', 'solid'],
  'ellipsis-vertical': ['faEllipsisVertical', 'solid'],
  'snowflake': ['faSnowflake', 'solid'],
  'pencil': ['faPencil', 'solid'],
  'link': ['faLink', 'solid'],
  'circle-check': ['faCircleCheck', 'solid'],
  'greater-than-equal': ['faGreaterThanEqual', 'solid'],
  'dollar-sign': ['faDollarSign', 'solid'],
  'spinner': ['faSpinner', 'solid'],
  'gavel': ['faGavel', 'solid'],
  'paperclip': ['faPaperclip', 'regular'],
  'equals': ['faEquals', 'solid'],
  'less-than-equal': ['faLessThanEqual', 'solid'],
  'arrow-up': ['faArrowUp', 'solid'],
  'arrow-up-right': ['faArrowUpRight', 'solid'],
  'arrow-down-right': ['faArrowDownRight', 'solid'],
  'sort': ['faSort', 'regular'],
  'sliders': ['faSliders', 'regular'],
  'filter': ['faFilter', 'solid'],
  'bars': ['faBars', 'solid'],
  'bars-filter': ['faBarsFilter', 'regular'],
  'download': ['faDownload', 'regular'],
  'caret-down': ['faCaretDown', 'solid'],
  'check': ['faCheck', 'solid'],
  'minus': ['faMinus', 'solid'],
  'terminal': ['faTerminal', 'solid'],
  'window-maximize': ['faWindowMaximize', 'solid'],
  'arrow-up-from-line': ['faArrowUpFromLine', 'solid'],
  'up-right-and-down-left-from-center': ['faUpRightAndDownLeftFromCenter', 'solid'],
  'down-left-and-up-right-to-center': ['faDownLeftAndUpRightToCenter', 'solid'],
  'microphone': ['faMicrophone', 'solid'],
  'arrow-turn-down-left': ['faArrowTurnDownLeft', 'solid'],
  'circle-info': ['faCircleInfo', 'solid'],
  'eye': ['faEye', 'solid'],
  'eye-slash': ['faEyeSlash', 'solid'],
  'arrow-left': ['faArrowLeft', 'solid'],
  'arrow-right': ['faArrowRight', 'solid'],
  'chart-column': ['faChartColumn', 'solid'],
  'arrow-left-to-line': ['faArrowLeftToLine', 'solid'],
  'arrows-left-right': ['faArrowsLeftRight', 'solid'],
  'trash-can': ['faTrashCan', 'solid'],
  'pen-to-square': ['faPenToSquare', 'solid'],
  'arrow-down': ['faArrowDown', 'solid'],
  'share-nodes': ['faShareNodes', 'solid'],
  'lock': ['faLock', 'solid'],
  'unlock': ['faUnlock', 'solid'],
  'shield': ['faShield', 'solid'],
  'star': ['faStar', 'solid'],
  'heart': ['faHeart', 'solid'],
  'circle-exclamation': ['faCircleExclamation', 'solid'],
  'triangle-exclamation': ['faTriangleExclamation', 'solid'],
  'circle-xmark': ['faCircleXmark', 'solid'],
  'print': ['faPrint', 'solid'],
  'receipt': ['faReceipt', 'solid'],
  'money-bill': ['faMoneyBill', 'solid'],
  'wallet': ['faWallet', 'solid'],
  'hand-holding-dollar': ['faHandHoldingDollar', 'solid'],
  'landmark': ['faLandmark', 'regular'],
  'piggy-bank': ['faPiggyBank', 'solid'],
  'money-bill-transfer': ['faMoneyBillTransfer', 'regular'],
  'clock-rotate-left': ['faClockRotateLeft', 'solid'],
  'file-invoice-dollar': ['faFileInvoiceDollar', 'regular'],
  'users': ['faUsers', 'solid'],
  'user-plus': ['faUserPlus', 'solid'],
  'user-minus': ['faUserMinus', 'solid'],
  'user-gear': ['faUserGear', 'solid'],
  'address-book': ['faAddressBook', 'solid'],
  'grip': ['faGrip', 'solid'],
  'grid-dividers': ['faGridDividers', 'solid'],
  'table-cells': ['faTableCells', 'solid'],
  'chart-pie': ['faChartPie', 'solid'],
  'arrow-down-arrow-up': ['faArrowDownArrowUp', 'solid'],
  'bolt': ['faBolt', 'solid'],
  'wand-magic-sparkles': ['faWandMagicSparkles', 'solid'],
  'code': ['faCode', 'solid'],
  'database': ['faDatabase', 'solid'],
  'server': ['faServer', 'solid'],
  'cloud': ['faCloud', 'solid'],
  'plug': ['faPlug', 'solid'],
  'key': ['faKey', 'solid'],
  'thumbtack': ['faThumbtack', 'solid'],
  'flag': ['faFlag', 'solid'],
  'location-dot': ['faLocationDot', 'solid'],
  'phone': ['faPhone', 'solid'],
  'image': ['faImage', 'solid'],
  'camera': ['faCamera', 'solid'],
  'video': ['faVideo', 'solid'],
  'music': ['faMusic', 'solid'],
  'volume-high': ['faVolumeHigh', 'solid'],
  'wifi': ['faWifi', 'solid'],
  'battery-full': ['faBatteryFull', 'solid'],
  'thumbs-up': ['faThumbsUp', 'solid'],
  'thumbs-down': ['faThumbsDown', 'solid'],
  'university': ['faUniversity', 'solid'],

  // =============================================
  // mercury-web DS icons — new additions
  // =============================================

  // New regular-only icons
  'acorn': ['faAcorn', 'regular'],
  'alt': ['faAlt', 'regular'],
  'angle-right': ['faAngleRight', 'regular'],
  'angle-up': ['faAngleUp', 'regular'],
  'arrow-down-to-line': ['faArrowDownToLine', 'regular'],
  'coins': ['faCoins', 'regular'],
  'command': ['faCommand', 'regular'],
  'code-merge': ['faCodeMerge', 'regular'],
  'code-pull-request': ['faCodePullRequest', 'regular'],
  'code-pull-request-closed': ['faCodePullRequestClosed', 'regular'],
  'external-link': ['faExternalLink', 'regular'],
  'hand': ['faHand', 'regular'],
  'image-slash': ['faImageSlash', 'regular'],
  'infinity': ['faInfinity', 'regular'],
  'info-circle': ['faInfoCircle', 'regular'],
  'moon': ['faMoon', 'regular'],
  'option': ['faOption', 'regular'],
  'pen': ['faPen', 'regular'],
  'planet-ringed': ['faPlanetRinged', 'regular'],
  'question-circle': ['faQuestionCircle', 'regular'],
  'search': ['faSearch', 'regular'],
  'slash-forward': ['faSlashForward', 'regular'],
  'sparkles': ['faSparkles', 'regular'],
  'sun': ['faSun', 'regular'],
  'trash': ['faTrash', 'regular'],
  'wreath-laurel': ['faWreathLaurel', 'regular'],
  'x': ['faX', 'regular'],

  // New solid-only icons
  'anchor': ['faAnchor', 'solid'],
  'arrow-up-arrow-down': ['faArrowUpArrowDown', 'solid'],
  'bow-arrow': ['faBowArrow', 'solid'],
  'campfire': ['faCampfire', 'solid'],
  'check-circle': ['faCheckCircle', 'solid'],
  'cloud-bolt': ['faCloudBolt', 'solid'],
  'clouds-moon': ['faCloudsMoon', 'solid'],
  'crown': ['faCrown', 'solid'],
  'deer': ['faDeer', 'solid'],
  'delete-left': ['faDeleteLeft', 'solid'],
  'dharmachakra': ['faDharmachakra', 'solid'],
  'exclamation-triangle': ['faExclamationTriangle', 'solid'],
  'fire-flame': ['faFireFlame', 'solid'],
  'hammer-war': ['faHammerWar', 'solid'],
  'olive-branch': ['faOliveBranch', 'solid'],
  'rocket-launch': ['faRocketLaunch', 'solid'],
  'sickle': ['faSickle', 'solid'],
  'skull-cow': ['faSkullCow', 'solid'],
  'staff-snake': ['faStaffSnake', 'solid'],
  'sword': ['faSword', 'solid'],
  'warning': ['faWarning', 'solid'],
  'wheat-awn': ['faWheatAwn', 'solid'],

  // Light style icons (fal)
  'file-upload-light': ['faFileUploadLight', 'light'],
  'link-light': ['faLinkLight', 'light'],
  'times-light': ['faTimesLight', 'light'],
  'xmark-light': ['faXmarkLight', 'light'],

  // Duotone style icons (fad)
  'check-duotone': ['faCheckDuotone', 'duotone'],
  'xmark-duotone': ['faXmarkDuotone', 'duotone'],
  'spinner-third-duotone': ['faSpinnerThird', 'duotone'],

  // Brand icons (fab)
  'windows': ['faWindows', 'brands'],

  // =============================================
  // Alternate-style variants of existing icons
  // (mercury-web DS uses these in a different style than above)
  // =============================================
  'house-solid': ['faHomeSolid', 'solid'],
  'chevron-down-regular': ['faChevronDownRegular', 'regular'],
  'chevron-up-regular': ['faChevronUpRegular', 'regular'],
  'chevron-left-regular': ['faChevronLeftRegular', 'regular'],
  'chevron-right-regular': ['faChevronRightRegular', 'regular'],
  'arrow-down-regular': ['faArrowDownRegular', 'regular'],
  'arrow-left-regular': ['faArrowLeftRegular', 'regular'],
  'arrow-right-regular': ['faArrowRightRegular', 'regular'],
  'arrow-up-regular': ['faArrowUpRegular', 'regular'],
  'arrow-up-from-line-regular': ['faArrowUpFromLineRegular', 'regular'],
  'arrow-turn-down-left-regular': ['faArrowTurnDownLeftRegular', 'regular'],
  'bars-filter-regular': ['faBarsFilterRegular', 'regular'],
  'building-columns-regular': ['faBuildingColumnsRegular', 'regular'],
  'chart-column-regular': ['faChartColumnRegular', 'regular'],
  'check-regular': ['faCheckRegular', 'regular'],
  'circle-exclamation-regular': ['faCircleExclamationRegular', 'regular'],
  'circle-info-regular': ['faCircleInfoRegular', 'regular'],
  'close-regular': ['faClose', 'regular'],
  'ellipsis-regular': ['faEllipsisRegular', 'regular'],
  'exclamation-triangle-regular': ['faExclamationTriangleRegular', 'regular'],
  'link-regular': ['faLinkRegular', 'regular'],
  'list-regular': ['faListRegular', 'regular'],
  'lock-regular': ['faLockRegular', 'regular'],
  'magnifying-glass-regular': ['faMagnifyingGlassRegular', 'regular'],
  'pencil-regular': ['faPencilRegular', 'regular'],
  'plus-regular': ['faPlusRegular', 'regular'],
  'table-cells-regular': ['faTableCellsRegular', 'regular'],
  'university-regular': ['faUniversityRegular', 'regular'],
  'user-solid': ['faUserSolid', 'solid'],
  'bookmark-solid': ['faBookmarkSolid', 'solid'],
  'moon-solid': ['faMoonSolid', 'solid'],
  'sun-solid': ['faSunSolid', 'solid'],
  'planet-ringed-solid': ['faPlanetRingedSolid', 'solid'],
  'search-solid': ['faSearchSolid', 'solid'],
  'wreath-laurel-solid': ['faWreathLaurelSolid', 'solid'],
  'times-regular': ['faTimesRegular', 'regular'],
  'times-solid': ['faTimesSolid', 'solid'],
  'xmark-regular': ['faXmarkRegular', 'regular'],
};

// Find icon by name (checking aliases and style-suffix fallbacks)
function findIcon(iconName) {
  // Direct lookup
  if (icons[iconName]) {
    return { name: iconName, data: icons[iconName] };
  }
  // Style-suffix fallback (e.g. chevron-down-regular -> chevron-down)
  const baseName = iconName.replace(/-(regular|solid|light|thin|duotone)$/, '');
  if (baseName !== iconName && icons[baseName]) {
    return { name: baseName, data: icons[baseName] };
  }
  // Search through all icons for alias matches (including on base name)
  const namesToCheck = [iconName];
  if (baseName !== iconName) namesToCheck.push(baseName);
  for (const checkName of namesToCheck) {
    for (const [name, data] of Object.entries(icons)) {
      if (data.aliases && data.aliases.names && data.aliases.names.includes(checkName)) {
        return { name, data };
      }
    }
  }
  return null;
}

// Get style prefix
function getPrefix(style) {
  const prefixMap = {
    'solid': 'fas',
    'regular': 'far',
    'light': 'fal',
    'thin': 'fat',
    'duotone': 'fad',
    'brands': 'fab',
  };
  return prefixMap[style] || 'fas';
}

// Generate icon definition
function generateIconDef(exportName, iconName, iconData, style) {
  const svg = iconData.svg[style];
  if (!svg) {
    console.warn(`  Warning: Style '${style}' not available for '${iconName}', trying 'solid'`);
    const fallbackSvg = iconData.svg['solid'];
    if (!fallbackSvg) {
      console.error(`  Error: No fallback style available for '${iconName}'`);
      return null;
    }
    return generateIconDef(exportName, iconName, iconData, 'solid');
  }
  
  const prefix = getPrefix(style);
  const width = svg.width;
  const height = svg.height;
  const unicode = iconData.unicode;
  const pathData = Array.isArray(svg.path) ? svg.path : svg.path;
  
  return {
    exportName,
    prefix,
    iconName,
    width,
    height,
    unicode,
    path: pathData,
  };
}

// Generate TypeScript output
function generateTypeScript(iconDefs) {
  let output = `/**
 * Font Awesome Pro 7.1.0 Icon Definitions
 * 
 * This file is auto-generated from the FA Pro metadata.
 * Run \`node src/icons/generate-icons.cjs\` to regenerate.
 * 
 * @fortawesome/fontawesome-pro License - Commercial License
 * Copyright 2025 Fonticons, Inc.
 */

import type { IconDefinition, IconPrefix, IconName } from '@fortawesome/fontawesome-svg-core';

// Helper to create icon definitions
function createIcon(
  prefix: IconPrefix,
  iconName: IconName,
  width: number,
  height: number,
  ligatures: string[],
  unicode: string,
  svgPathData: string | string[]
): IconDefinition {
  return {
    prefix,
    iconName,
    icon: [width, height, ligatures, unicode, svgPathData],
  };
}

`;

  // Group by prefix for organization
  const byPrefix = {};
  for (const def of iconDefs) {
    if (!byPrefix[def.prefix]) byPrefix[def.prefix] = [];
    byPrefix[def.prefix].push(def);
  }
  
  // Generate exports
  for (const [prefix, defs] of Object.entries(byPrefix)) {
    const prefixName = prefix === 'far' ? 'Regular' : prefix === 'fas' ? 'Solid' : prefix === 'fal' ? 'Light' : prefix === 'fab' ? 'Brands' : 'Other';
    output += `// ${prefixName} Style Icons (${prefix})\n`;
    
    for (const def of defs) {
      const pathStr = Array.isArray(def.path) 
        ? JSON.stringify(def.path)
        : `"${def.path}"`;
      
      output += `export const ${def.exportName}: IconDefinition = createIcon('${def.prefix}' as IconPrefix, '${def.iconName}' as IconName, ${def.width}, ${def.height}, [], '${def.unicode}', ${pathStr});\n`;
    }
    output += '\n';
  }
  
  // Add re-exports for compatibility
  output += `// Re-export types from fontawesome-svg-core for convenience
export type { IconDefinition, IconPrefix, IconName } from '@fortawesome/fontawesome-svg-core';
`;

  return output;
}

// Main
function main() {
  console.log('Generating Font Awesome Pro icon definitions...\n');
  
  const iconDefs = [];
  const missing = [];
  
  for (const [faName, [exportName, style]] of Object.entries(iconMapping)) {
    const found = findIcon(faName);
    
    if (found) {
      console.log(`✓ Found '${faName}' (actual: '${found.name}') -> ${exportName}`);
      const def = generateIconDef(exportName, found.name, found.data, style);
      if (def) {
        iconDefs.push(def);
      }
    } else {
      console.log(`✗ Missing '${faName}' -> ${exportName}`);
      missing.push(faName);
    }
  }
  
  console.log(`\nGenerated ${iconDefs.length} icon definitions.`);
  if (missing.length > 0) {
    console.log(`Missing icons: ${missing.join(', ')}`);
  }
  
  // Write output
  const outputPath = path.join(__dirname, 'index.ts');
  const typescript = generateTypeScript(iconDefs);
  fs.writeFileSync(outputPath, typescript);
  console.log(`\nWritten to ${outputPath}`);
}

main();
