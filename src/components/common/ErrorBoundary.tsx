import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from './Text';

type Props = { children: React.ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    if (__DEV__) {
      console.error(error, info.componentStack);
    }
  }

  private reset = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <View className="flex-1 items-center justify-center gap-4 bg-bgSecondary px-6">
        <Text variant="h3" className="text-center">
          Something went wrong
        </Text>
        <Text variant="body2" tone="disabled" className="text-center">
          Please try again. If the problem continues, restart the app.
        </Text>
        <Pressable
          onPress={this.reset}
          className="rounded-pill bg-buttonBg px-6 py-3"
        >
          <Text variant="button" tone="buttonText">
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }
}

export default ErrorBoundary;
