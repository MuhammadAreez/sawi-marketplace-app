import { showToast, useToastStore } from '../src/store/toastStore';

describe('toastStore', () => {
  beforeEach(() => useToastStore.getState().hide());

  it('shows a success toast by default', () => {
    showToast('Link copied');
    expect(useToastStore.getState().toast).toMatchObject({
      message: 'Link copied',
      tone: 'success',
    });
  });

  it('replaces the current toast with a new id', () => {
    showToast('First');
    const first = useToastStore.getState().toast;
    showToast('Second', 'error');
    const second = useToastStore.getState().toast;
    expect(second?.message).toBe('Second');
    expect(second?.tone).toBe('error');
    expect(second?.id).not.toBe(first?.id);
  });

  it('clears on hide', () => {
    showToast('Gone soon');
    useToastStore.getState().hide();
    expect(useToastStore.getState().toast).toBeNull();
  });
});
