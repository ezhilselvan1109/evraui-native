import type { WithSpringConfig } from 'react-native-reanimated';

export const DISPLAY_NAME = {
  ROOT: 'EvraUINative.Tabs.Root',
  LIST: 'EvraUINative.Tabs.List',
  LIST_BACKGROUND: 'EvraUINative.Tabs.ListBackground',
  SCROLL_VIEW: 'EvraUINative.Tabs.ScrollView',
  TRIGGER: 'EvraUINative.Tabs.Trigger',
  LABEL: 'EvraUINative.Tabs.Label',
  INDICATOR: 'EvraUINative.Tabs.Indicator',
  SEPARATOR: 'EvraUINative.Tabs.Separator',
  CONTENT: 'EvraUINative.Tabs.Content',
} as const;

export const DEFAULT_INDICATOR_SPRING_CONFIG: WithSpringConfig = {
  stiffness: 1200,
  damping: 120,
};
