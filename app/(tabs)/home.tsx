import { View, Text, StyleSheet, Image, ImageBackground } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={{ uri: "https://png.pngtree.com/background/20210716/original/pngtree-white-abstract-vector-web-background-design-picture-image_1354906.jpg" }} // Replace with your background image
      style={styles.background}
    >
      <View style={styles.overlay}>
        {/* Logo */}
        <Image
          source={{ uri: "https://www.shutterstock.com/image-vector/sports-car-vehicle-silhouette-front-600nw-2247123001.jpg" }} // Replace with your logo
          style={styles.logo}
        />

        {/* Texts */}
        <Text style={styles.title}>Welcome!</Text>
        <Text style={styles.subtitle}>You’re now logged in</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(255,255,255,0.7)", // semi-transparent overlay
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 60, // makes it round
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#333",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  subtitle: {
    fontSize: 18,
    color: "#333",
    marginBottom: 30,
  },
});
