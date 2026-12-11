
import React, { useCallback, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "@/assets/css/login";
import { router } from "expo-router";
import { useAuthContext } from "@/src/contexts/AuthContext";

const TREE_IMAGE = require("@/assets/img/Home Dry Forest.png");

export default function LoginScreen() {
  const { 
    loading, 
    isOnline,
    credentials,

    login,
    handleCredentials,
    resetCredentials,
    isFormValid
  } = useAuthContext();

  const handleSubmit = useCallback( async () => {
    const success = await login();
    
    if (success) {
      router.push('/(tabs)');
    } else {
    }
  }, [login]);
  
  useEffect(() => {
    resetCredentials();
    console.log('🧹 Formulaire réinitialisé');
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1, width: "100%" }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 44 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.loginContainer}>
            <Text style={styles.title}>Connexion</Text>
            <Text style={styles.subtitle}>Dry Forest</Text>

            {/* Indicateur de statut discret */}
            <View style={styles.statusContainer}>
              <Text style={styles.statusText}>
                {isOnline ? "🟢 En ligne" : "🔴 Hors ligne"}
              </Text>
            </View>

            <Image source={TREE_IMAGE} style={styles.treeImage} resizeMode="contain" />
            
            <TextInput
              style={styles.input}
              placeholder="Identifiant"
              placeholderTextColor="rgba(255,255,255,0.7)"
              value={credentials.username}
              onChangeText={(text) => handleCredentials('username', text)}
              autoCapitalize="none"
              editable={!loading}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Mot de passe"
              placeholderTextColor="rgba(255,255,255,0.7)"
              value={credentials.password}
              onChangeText={(text) => handleCredentials('password', text)}
              secureTextEntry
              editable={!loading}
            />

            <TouchableOpacity 
              style={[
                styles.button, 
                loading && styles.buttonDisabled
              ]} 
              onPress={handleSubmit}
              disabled={loading || !isFormValid}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.buttonText}>
                  Se connecter
                </Text>
              )}
            </TouchableOpacity>
            
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}