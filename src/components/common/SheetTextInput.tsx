import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { cssInterop } from 'nativewind';

// gorhom tracks this input to keep it above the keyboard; NativeWind needs to
// be told it accepts className.
cssInterop(BottomSheetTextInput, { className: 'style' });

/** Text input for use inside a BottomSheet. */
export const SheetTextInput = BottomSheetTextInput;

export default SheetTextInput;
