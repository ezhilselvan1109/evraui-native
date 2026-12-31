import type { ReactNode } from 'react';
import type { EvraUINativeConfig } from '../evra-ui-native/types';

/**
 * Configuration object for EvraUINativeProviderRaw
 *
 * @description
 * A subset of {@link EvraUINativeConfig} containing only the configuration
 * options supported by the raw provider.
 */
export type EvraUINativeConfigRaw = Pick<
  EvraUINativeConfig,
  'textProps' | 'textInputProps' | 'animation' | 'devInfo' | 'isRTL'
>;

/**
 * Props for EvraUINativeProviderRaw component
 *
 * @interface EvraUINativeProviderRawProps
 *
 * @description
 * Props for the raw variant of the provider that includes only
 * a subset of functionality from {@link EvraUINativeProviderProps}.
 */
export interface EvraUINativeProviderRawProps {
  /**
   * Child components to render within the raw provider
   */
  children: ReactNode;

  /**
   * Configuration object for the raw provider
   *
   * @description
   * A subset of configuration options supported by the raw provider.
   * See {@link EvraUINativeConfigRaw} for available options.
   */
  config?: EvraUINativeConfigRaw;
}
