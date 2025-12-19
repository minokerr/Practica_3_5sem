import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  Pressable,
  TouchableOpacity,
} from "react-native";

const ProfileScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Image
          style={styles.avatar}
          source={{
            uri: "http://magic-winx.ru/data/uploads/personaji/stella/mini/winx-stella-15-m.jpg",
          }}
        />
        <View style={styles.textContainer}>
          <Text style={styles.name}>Стелла, фея React и JS</Text>
          <Text style={styles.title}>Senior Frontend Developer</Text>
          <Text style={styles.bio}>
            Люблю путешествия, бамбл-кофе и себя. Разрабатываю мобильные
            приложения уже 5 лет(нет).
          </Text>
        </View>
        <View style={styles.txtS}>
          <Text style={styles.title2}>Умею:</Text>
        </View>
        <View style={styles.skills}>
          <Text style={styles.txtSkills}>Ходить</Text>
          <Text style={styles.txtSkills}>Летать</Text>
          <Text style={styles.txtSkills}>Есть</Text>
        </View>
        <View style={styles.boxBtn}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.txtButton}>Подписаться</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  skills: {
    paddingVertical: 10,
    width: `auto`,
    flexDirection: "row",
    flexWrap: `wrap`,
    justifyContent: `center`,
    alignItems: `center`,
    gap: 20,
    marginBottom: 16,
  },
  title2: {
    fontSize: 18,
    color: "#636363",
  },
  txtSkills: {
    color: "white",
    backgroundColor: "#ffa50080",
    padding: 5,
    paddingHorizontal: 10,
    borderRadius: 50,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },

  button: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 8,
  },
  txtButton: {
    color: "white",
  },
  card: {
    margin: 15,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    // Тень для iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    // Тень для Android
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    // Делаем круг
    marginBottom: 16,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  name: {
    color:"#ffa500",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
  },
  title: {
    fontSize: 16,
    color: "#636363",
    marginBottom: 8,
    textAlign: "center",
  },
  bio: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
  },
});

export default ProfileScreen;
