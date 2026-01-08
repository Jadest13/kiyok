import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Alert, BackHandler, Button, Dimensions, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import WebView, { WebViewMessageEvent } from 'react-native-webview';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

function close() {
  Alert.alert('종료하시겠어요?', '확인을 누르면 종료합니다.', [
    {
      text: '취소',
      onPress: () => {},
      style: 'cancel',
    },
    { text: '확인', onPress: () => BackHandler.exitApp() },
  ]);
}

const WebViewContainer = ({ baseURL }: { baseURL: string }) => {
  const webViewRef = useRef<WebView>(null);

  const onMessage = (e: WebViewMessageEvent) => {
    const data = e.nativeEvent.data; // 알림
    Alert.alert(data);
  };

  const [navState, setNavState] = useState({
    url: '',
    canGoBack: false,
  });

  useEffect(() => {
    const handleBackButton = () => {
      if (navState.canGoBack) {
        if (navState.url === '') {
          close();
        } else {
          webViewRef.current?.goBack();
        }
      } else {
        close();
      }

      return true;
    };

    BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    // return () => {
    //   BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
    // };
  }, [navState]);

  useEffect(() => {
    webViewRef.current?.postMessage('알림');
  }, [webViewRef.current]);

  const postMessage = () => {
    webViewRef.current?.postMessage('알림');
  };

  return (
    <WebView
      ref={webViewRef}
      allowsBackForwardNavigationGestures={true}
      style={styles.webview}
      source={{ uri: baseURL }}
      onMessage={onMessage}
      onNavigationStateChange={(navState) =>
        setNavState({
          url: navState.url,
          canGoBack: navState.canGoBack,
        })
      }
    />
  );
};

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <WebViewContainer baseURL="http://192.168.0.206:5173" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  webview: {
    flex: 1,
    width: windowWidth,
    height: windowHeight,
  },
});
