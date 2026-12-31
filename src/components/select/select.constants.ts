/**
 * Display names for the Select components
 */
export const DISPLAY_NAME = {
  ROOT: 'EvraUINative.Select.Root',
  TRIGGER: 'EvraUINative.Select.Trigger',
  TRIGGER_BACKGROUND: 'EvraUINative.Select.TriggerBackground',
  VALUE: 'EvraUINative.Select.Value',
  PORTAL: 'EvraUINative.Select.Portal',
  OVERLAY: 'EvraUINative.Select.Overlay',
  CONTENT: 'EvraUINative.Select.Content',
  CONTENT_BACKGROUND: 'EvraUINative.Select.ContentBackground',
  ITEM: 'EvraUINative.Select.Item',
  ITEM_LABEL: 'EvraUINative.Select.ItemLabel',
  ITEM_DESCRIPTION: 'EvraUINative.Select.ItemDescription',
  ITEM_INDICATOR: 'EvraUINative.Select.ItemIndicator',
  LIST_LABEL: 'EvraUINative.Select.ListLabel',
  CLOSE: 'EvraUINative.Select.Close',
  TRIGGER_INDICATOR: 'EvraUINative.Select.TriggerIndicator',
  CHEVRON_DOWN_ICON: 'EvraUINative.Select.ChevronDownIcon',
} as const;

/**
 * Default icon size for the indicator
 */
export const DEFAULT_ICON_SIZE = 16;

/**
 * Spring configuration for indicator animation
 */
export const INDICATOR_SPRING_CONFIG = {
  damping: 140,
  stiffness: 1000,
  mass: 4,
};

/**
 * Default offset from trigger element
 */
export const DEFAULT_OFFSET = 8;

/**
 * Default alignment offset
 */
export const DEFAULT_ALIGN_OFFSET = 0;

/**
 * Default screen edge insets
 */
export const DEFAULT_INSETS = {
  top: 12,
  bottom: 12,
  left: 12,
  right: 12,
};
