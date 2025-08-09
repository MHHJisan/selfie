import * as AppleAuthentication from "expo-apple-authentication";
import * as Google from "expo-auth-session/providers/google";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const LoginScreen = () => {
  const router = useRouter();
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: "YOUR_GOOGLE_CLIENT_ID",
    iosClientId: "YOUR_IOS_CLIENT_ID",
    androidClientId: "YOUR_ANDROID_CLIENT_ID",
  });

  React.useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      // Navigate to tabs after successful login
      router.replace("/(tabs)");
    }
  }, [response]);

  const handleAppleSignIn = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      // Navigate to tabs after successful login
      router.replace("/(tabs)");
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/img/selfie.png")} // Updated to use require
        style={styles.logo}
      />
      <Text style={styles.title}>Selfie</Text>
      <Text style={styles.subtitle}>Connecting Smiles</Text>
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Sign In With</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => promptAsync()}
          disabled={!request}
        >
          <Image
            source={require("../../assets/img/google-icon.png")} // Example for Google icon
            style={styles.icon}
          />
          <Text style={styles.buttonText}>Sign In With Google</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonApple}
          onPress={handleAppleSignIn}
        >
          <Image
            source={require("../../assets/img/apple-icon.png")} // Example for Apple icon
            style={styles.icon}
          />
          <Text style={styles.buttonTextApple}>Sign In With Apple</Text>
        </TouchableOpacity>
        <Text style={styles.terms}>I Accept The Terms & Conditions</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 80,
    marginBottom: 50,
  },
  title: { color: "#fff", fontSize: 30, fontWeight: "bold", marginBottom: 20 },
  subtitle: { color: "#fff", fontSize: 20, marginBottom: 140 },
  loginContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 30,
    width: "100%",
    height: "50%",
    alignItems: "center",
  },
  loginText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 60,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#f1f1f1",
    padding: 10,
    width: "80%",
    height: "15%",
    marginVertical: 10,
    borderRadius: 15,
  },
  buttonApple: {
    flexDirection: "row",
    alignItems: "center",
    textAlign: "justify",
    // textAlign: "center",
    backgroundColor: "#000",
    padding: 10,
    width: "80%",
    height: "15%",
    marginVertical: 10,
    borderRadius: 15,
  },
  icon: { width: 40, height: 40, marginRight: 10 },
  buttonText: { fontSize: 20, color: "#000", fontWeight: "bold" },
  buttonTextApple: {
    fontSize: 20,
    color: "#f1f1f1",
    fontWeight: "bold",
  },
  terms: { textAlign: "center", marginTop: 80, color: "#666" },
});

export default LoginScreen;
