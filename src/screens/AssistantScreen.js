
import React, {
  useState,
  useRef,
  useEffect,
  useCallback
} from "react";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import * as Speech from "expo-speech";

import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent
} from "expo-speech-recognition";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import api from "../services/api";

const assistantTranslations = {
  en: {
    title: "AI Farming Assistant",
    subtitle: "Your smart farming companion",
    online: "Farming Assistant",
    welcome:
      "Namaste! 🌱 I am your Smart Farming Assistant. Ask me anything about crops, fertilizers, irrigation, or farming.",
    suggestionsTitle: "Try asking",
    suggestions: [
      "How to grow wheat?",
      "Best fertilizer for onion?",
      "How to control pests?",
      "How much water does tomato need?"
    ],
    placeholder: "Ask your farming question...",
    thinking: "Assistant is thinking...",
    error:
      "Unable to connect to the AI assistant. Please check your internet connection and try again.",
    fallback:
      "Sorry, I could not generate a response. Please try again.",
    listening: "Listening... Speak now",
    microphonePermission: "Microphone permission is required.",
    voiceError: "Voice recognition failed. Please try again.",
    noSpeech: "No speech detected. Please try again.",
    speak: "Listen to answer",
    stopSpeaking: "Stop speaking"
  },

  mr: {
    title: "AI शेती सहाय्यक",
    subtitle: "तुमचा स्मार्ट शेतीचा साथीदार",
    online: "शेती सहाय्यक",
    welcome:
      "नमस्कार! 🌱 मी तुमचा स्मार्ट शेती सहाय्यक आहे. पिके, खते, सिंचन किंवा शेतीबद्दल मला कोणताही प्रश्न विचारा.",
    suggestionsTitle: "हे प्रश्न विचारून पहा",
    suggestions: [
      "गव्हाची लागवड कशी करावी?",
      "कांद्यासाठी सर्वोत्तम खत कोणते?",
      "पिकांवरील कीड कशी नियंत्रित करावी?",
      "टोमॅटोला किती पाणी द्यावे?"
    ],
    placeholder: "शेतीविषयक प्रश्न विचारा...",
    thinking: "सहाय्यक विचार करत आहे...",
    error:
      "AI सहाय्यकाशी संपर्क साधता आला नाही. कृपया इंटरनेट कनेक्शन तपासून पुन्हा प्रयत्न करा.",
    fallback:
      "क्षमस्व, उत्तर तयार करता आले नाही. कृपया पुन्हा प्रयत्न करा.",
    listening: "ऐकत आहे... आता बोला",
    microphonePermission: "मायक्रोफोनची परवानगी आवश्यक आहे.",
    voiceError: "आवाज ओळखता आला नाही. पुन्हा प्रयत्न करा.",
    noSpeech: "आवाज ऐकू आला नाही. पुन्हा प्रयत्न करा.",
    speak: "उत्तर ऐका",
    stopSpeaking: "बोलणे थांबवा"
  },

  hi: {
    title: "AI कृषि सहायक",
    subtitle: "आपका स्मार्ट खेती साथी",
    online: "कृषि सहायक",
    welcome:
      "नमस्ते! 🌱 मैं आपका स्मार्ट कृषि सहायक हूँ। फसलों, खाद, सिंचाई या खेती से जुड़ा कोई भी सवाल पूछें।",
    suggestionsTitle: "ये सवाल पूछें",
    suggestions: [
      "गेहूं की खेती कैसे करें?",
      "प्याज के लिए सबसे अच्छा उर्वरक कौन सा है?",
      "फसलों में कीटों को कैसे नियंत्रित करें?",
      "टमाटर को कितने पानी की आवश्यकता होती है?"
    ],
    placeholder: "खेती से जुड़ा सवाल पूछें...",
    thinking: "सहायक जवाब तैयार कर रहा है...",
    error:
      "AI सहायक से कनेक्ट नहीं हो सका। कृपया इंटरनेट कनेक्शन जांचें और पुनः प्रयास करें।",
    fallback:
      "क्षमा करें, उत्तर तैयार नहीं हो सका। कृपया पुनः प्रयास करें।",
    listening: "सुन रहा है... अब बोलें",
    microphonePermission: "माइक्रोफोन की अनुमति आवश्यक है।",
    voiceError: "आवाज पहचानने में समस्या हुई। पुनः प्रयास करें।",
    noSpeech: "कोई आवाज नहीं मिली। पुनः प्रयास करें।",
    speak: "जवाब सुनें",
    stopSpeaking: "बोलना बंद करें"
  }
};

const languageNames = {
  en: "English",
  mr: "Marathi",
  hi: "Hindi"
};

const speechLocales = {
  en: "en-IN",
  mr: "mr-IN",
  hi: "hi-IN"
};

export default function AssistantScreen({ navigation }) {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  const labels =
    assistantTranslations[language] ||
    assistantTranslations.en;

  const speechLocale =
    speechLocales[language] || "en-IN";

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: "1",
      text: labels.welcome,
      sender: "bot"
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [voiceError, setVoiceError] = useState("");

  const flatListRef = useRef(null);

  // Speech recognition event listeners
  useSpeechRecognitionEvent("start", () => {
    setIsListening(true);
    setVoiceError("");
  });

  useSpeechRecognitionEvent("end", () => {
    setIsListening(false);
  });

  useSpeechRecognitionEvent("result", (event) => {
    const transcript = event.results?.[0]?.transcript;

    if (transcript) {
      setMessage(transcript);
      setVoiceError("");
    }
  });

  useSpeechRecognitionEvent("error", (event) => {
    setIsListening(false);

    if (event.error === "aborted") {
      return;
    }

    if (event.error === "no-speech") {
      setVoiceError(labels.noSpeech);
      return;
    }

    if (event.error === "not-allowed") {
      setVoiceError(labels.microphonePermission);
      return;
    }

    console.log("Speech Recognition Error:", event);

    setVoiceError(labels.voiceError);
  });

  // Update welcome message when app language changes.
  useEffect(() => {
    setMessages((previous) => {
      if (
        previous.length === 1 &&
        previous[0].id === "1"
      ) {
        return [
          {
            ...previous[0],
            text: labels.welcome
          }
        ];
      }

      return previous;
    });
  }, [labels.welcome]);

  // Stop speech when leaving this screen.
  useEffect(() => {
    return () => {
      Speech.stop();

      try {
        ExpoSpeechRecognitionModule.abort();
      } catch (error) {
        // Recognition may already be stopped.
      }
    };
  }, []);

  // Start or stop voice recognition.
  const toggleVoiceRecognition = async () => {
    if (isListening) {
      ExpoSpeechRecognitionModule.stop();
      return;
    }

    if (loading) return;

    try {
      setVoiceError("");

      Speech.stop();
      setSpeakingId(null);

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setVoiceError(labels.microphonePermission);
        return;
      }

      ExpoSpeechRecognitionModule.start({
        lang: speechLocale,
        interimResults: false,
        continuous: false,
        maxAlternatives: 1
      });
    } catch (error) {
      console.log("Voice Start Error:", error);
      setIsListening(false);
      setVoiceError(labels.voiceError);
    }
  };

  // Read an AI response aloud.
  const speakMessage = async (item) => {
    try {
      if (speakingId === item.id) {
        await Speech.stop();
        setSpeakingId(null);
        return;
      }

      await Speech.stop();

      setSpeakingId(item.id);

      Speech.speak(item.text, {
        language: speechLocale,
        rate: 0.9,
        pitch: 1.0,

        onDone: () => {
          setSpeakingId(null);
        },

        onStopped: () => {
          setSpeakingId(null);
        },

        onError: (error) => {
          console.log("Text to Speech Error:", error);
          setSpeakingId(null);
        }
      });
    } catch (error) {
      console.log("Speech Error:", error);
      setSpeakingId(null);
    }
  };

  // Send question to existing AI backend.
  const sendMessage = async (customMessage) => {
    const question = (customMessage || message).trim();

    if (!question || loading) return;

    if (isListening) {
      ExpoSpeechRecognitionModule.stop();
    }

    await Speech.stop();
    setSpeakingId(null);
    setVoiceError("");

    const userMessage = {
      id: Date.now().toString(),
      text: question,
      sender: "user"
    };

    setMessages((previous) => [
      ...previous,
      userMessage
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/ai/chat", {
        message: question,
        question: question,
        language: language,
        preferredLanguage:
          languageNames[language] || "English"
      });

      const answer =
        response.data.answer ||
        response.data.response ||
        response.data.message ||
        labels.fallback;

      const botMessage = {
        id: `${Date.now()}-bot`,
        text:
          typeof answer === "string"
            ? answer
            : JSON.stringify(answer),
        sender: "bot"
      };

      setMessages((previous) => [
        ...previous,
        botMessage
      ]);

    } catch (error) {
      console.log(
        "AI Assistant Error:",
        error.response?.data || error.message
      );

      const errorMessage =
        error.response?.data?.message ||
        labels.error;

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-error`,
          text: errorMessage,
          sender: "bot"
        }
      ]);

    } finally {
      setLoading(false);

      setTimeout(() => {
        flatListRef.current?.scrollToEnd({
          animated: true
        });
      }, 200);
    }
  };

  // Render individual chat message.
  const renderMessage = ({ item }) => {
    const isUser = item.sender === "user";
    const isSpeaking = speakingId === item.id;

    return (
      <View
        style={[
          styles.messageRow,
          isUser && styles.userMessageRow
        ]}
      >
        {!isUser && (
          <View style={styles.botAvatar}>
            <Ionicons
              name="leaf"
              size={19}
              color={COLORS.white}
            />
          </View>
        )}

        <View
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.botBubble
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isUser && styles.userMessageText
            ]}
          >
            {item.text}
          </Text>

          {!isUser && (
            <TouchableOpacity
              style={styles.speakButton}
              onPress={() => speakMessage(item)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isSpeaking ? "stop-circle" : "volume-high"}
                size={17}
                color={COLORS.primary}
              />

              <Text style={styles.speakText}>
                {isSpeaking
                  ? labels.stopSpeaking
                  : labels.speak}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {isUser && (
          <View style={styles.userAvatar}>
            <Ionicons
              name="person"
              size={17}
              color={COLORS.white}
            />
          </View>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
    >
      <View style={styles.headerContainer}>
        <Header
          title={labels.title}
          subtitle={labels.subtitle}
          onBack={() => navigation.goBack()}
        />

        <View style={styles.onlineStatus}>
          <View style={styles.onlineDot} />

          <Text style={styles.onlineText}>
            {labels.online}
          </Text>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({
            animated: true
          })
        }
        ListFooterComponent={
          loading ? (
            <View style={styles.typingContainer}>
              <ActivityIndicator
                size="small"
                color={COLORS.primary}
              />

              <Text style={styles.typingText}>
                {labels.thinking}
              </Text>
            </View>
          ) : null
        }
      />

      {messages.length <= 1 && (
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>
            {labels.suggestionsTitle}
          </Text>

          <View style={styles.suggestionsList}>
            {labels.suggestions.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.suggestionChip}
                onPress={() => sendMessage(item)}
                disabled={loading}
                activeOpacity={0.7}
              >
                <Text style={styles.suggestionText}>
                  {item}
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={14}
                  color={COLORS.primary}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {voiceError ? (
        <Text style={styles.voiceError}>
          {voiceError}
        </Text>
      ) : null}

      {isListening && (
        <View style={styles.listeningContainer}>
          <Ionicons
            name="radio"
            size={17}
            color={COLORS.primary}
          />

          <Text style={styles.listeningText}>
            {labels.listening}
          </Text>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder={labels.placeholder}
          placeholderTextColor={COLORS.placeholder}
          multiline
          maxLength={1000}
          editable={!loading}
        />

        <TouchableOpacity
          style={[
            styles.micButton,
            isListening && styles.activeMicButton
          ]}
          onPress={toggleVoiceRecognition}
          disabled={loading}
          activeOpacity={0.7}
          accessibilityLabel="Voice input"
        >
          <Ionicons
            name={isListening ? "mic" : "mic-outline"}
            size={21}
            color={COLORS.white}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.sendButton,
            (!message.trim() || loading) && styles.disabledButton
          ]}
          onPress={() => sendMessage()}
          disabled={!message.trim() || loading}
          activeOpacity={0.7}
        >
          <Ionicons
            name="send"
            size={20}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  headerContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },

  onlineStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    marginLeft: 5
  },

  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 7
  },

  onlineText: {
    color: COLORS.secondaryText,
    fontSize: 12
  },

  chatContent: {
    padding: 16,
    paddingBottom: 20
  },

  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 16
  },

  userMessageRow: {
    justifyContent: "flex-end"
  },

  botAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9
  },

  userAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.info,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8
  },

  messageBubble: {
    maxWidth: "78%",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 16
  },

  botBubble: {
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  userBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4
  },

  messageText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21
  },

  userMessageText: {
    color: COLORS.white
  },

  speakButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border
  },

  speakText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "600",
    marginLeft: 6
  },

  typingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 44,
    marginBottom: 15
  },

  typingText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginLeft: 8
  },

  suggestionsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12
  },

  suggestionsTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 10
  },

  suggestionsList: {
    gap: 8
  },

  suggestionChip: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 11,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },

  suggestionText: {
    color: COLORS.text,
    fontSize: 12,
    flex: 1
  },

  voiceError: {
    color: COLORS.danger,
    fontSize: 12,
    paddingHorizontal: 15,
    paddingBottom: 8
  },

  listeningContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 9
  },

  listeningText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 7
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border
  },

  input: {
    flex: 1,
    minHeight: 45,
    maxHeight: 110,
    backgroundColor: COLORS.background,
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text
  },

  micButton: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: COLORS.info,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 7
  },

  activeMicButton: {
    backgroundColor: COLORS.danger
  },

  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 7
  },

  disabledButton: {
    opacity: 0.5
  }
});
