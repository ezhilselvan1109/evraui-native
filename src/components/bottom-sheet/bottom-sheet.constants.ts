import type { SheetDetent } from '@lodev09/react-native-true-sheet';

/**
 * Display names for BottomSheet components
 */
export const DISPLAY_NAME = {
  ROOT: 'EvraUINative.BottomSheet.Root',
  CONTENT: 'EvraUINative.BottomSheet.Content',
  HEADER: 'EvraUINative.BottomSheet.Header',
  BODY: 'EvraUINative.BottomSheet.Body',
  FOOTER: 'EvraUINative.BottomSheet.Footer',
  CLOSE: 'EvraUINative.BottomSheet.Close',
  TITLE: 'EvraUINative.BottomSheet.Title',
  DESCRIPTION: 'EvraUINative.BottomSheet.Description',
};

/**
 * Detents used when `BottomSheet` gets none: size the sheet to its content.
 */
export const DEFAULT_DETENTS: SheetDetent[] = ['auto'];

/**
 * Thrown when `@lodev09/react-native-true-sheet` is not installed.
 */
export const MISSING_PACKAGE_ERROR =
  'BottomSheet requires @lodev09/react-native-true-sheet. Install it to use BottomSheet or presentation="bottom-sheet".';
