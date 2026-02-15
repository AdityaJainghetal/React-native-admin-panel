import React from "react";
import { View, Text, Alert } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import styles from "../styles/globalStyles";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

    const handleRegister = () => {
    if (email && password) {
      Alert.alert("Registration Successful");
      navigation.replace("Login");
    }
    else {      Alert.alert("Please fill in all fields");
    }
    };

    return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
        <CustomInput placeholder="Email" value={email} onChangeText={setEmail} />
        <CustomInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
        <CustomButton title="Register" onPress={handleRegister} />
        <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
        Already have an account? Login
      </Text>
    </View>
  );
}
