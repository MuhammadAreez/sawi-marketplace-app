import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { ProfileAvatar } from './ProfileAvatar';

const LABEL = 'Change profile photo';

const render = (element: React.ReactElement) => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(element);
  });
  return renderer.root;
};

const findButton = (root: ReactTestRenderer.ReactTestInstance) =>
  root.findAll(
    node =>
      node.props.accessibilityLabel === LABEL &&
      typeof node.props.onPress === 'function',
  );

describe('ProfileAvatar', () => {
  it('is a "Change profile photo" button when given onPress', () => {
    const onPress = jest.fn();
    const [button] = findButton(
      render(<ProfileAvatar source={null} variant="own" onPress={onPress} />),
    );
    ReactTestRenderer.act(() => button.props.onPress());
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("stays a plain image without onPress, as on other people's profiles", () => {
    const root = render(
      <ProfileAvatar source={null} variant="other" isVerified />,
    );
    expect(findButton(root)).toHaveLength(0);
  });

  it('blocks taps while a new photo uploads', () => {
    const [button] = findButton(
      render(
        <ProfileAvatar
          source={null}
          variant="own"
          onPress={jest.fn()}
          isBusy
        />,
      ),
    );
    expect(button.props.disabled).toBe(true);
  });
});
