import { Link } from "expo-router";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import api from "../utils/crud-api";

type Phone = {
  id: string;
  name: string;
  sect: string;
  tel: string;
};

type CardProps = {
  phone: Phone;
  refresh: () => void;
};

export default function Card({ phone, refresh }: CardProps) {
  const delPhone = async (id: string) => {
    try {
      await api.delete(`phones/${id}`);
      refresh();
    } catch (err) {
      console.log("Delete error:", err);

      if (Platform.OS === "web") {
        window.alert("Unable to delete phone information.");
      } else {
        Alert.alert(
          "Error",
          "Unable to delete phone information."
        );
      }
    }
  };

  const confirmDelete = () => {
    const message = `Are you sure you want to delete ${phone.name}?`;

    if (Platform.OS === "web") {
      const confirmed = window.confirm(message);

      if (confirmed) {
        delPhone(phone.id);
      }
    } else {
      Alert.alert(
        "Delete Contact",
        message,
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => delPhone(phone.id),
          },
        ],
        {
          cancelable: true,
        }
      );
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {phone.name
              ? phone.name.charAt(0).toUpperCase()
              : "?"}
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>
            {phone.name}
          </Text>

          <View style={styles.sectionBadge}>
            <Text style={styles.sectionText}>
              🎓 {phone.sect}
            </Text>
          </View>

          <Text style={styles.tel}>
            ☎️ {phone.tel}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.buttonContainer}>
        <Link
          href={{
            pathname: "/editPhone",
            params: {
              id: phone.id,
              name: phone.name,
              sect: phone.sect,
              tel: phone.tel,
            },
          }}
          push
          asChild
        >
          <TouchableOpacity
            style={styles.editButton}
            activeOpacity={0.8}
          >
            <Text style={styles.editButtonText}>
              ✏️ Edit
            </Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity
          onPress={confirmDelete}
          style={styles.deleteButton}
          activeOpacity={0.8}
        >
          <Text style={styles.deleteButtonText}>
            🗑️ Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E6EEE9",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#DDEDE4",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },

  avatarText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4F8A70",
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 19,
    fontWeight: "800",
    color: "#3F5149",
    marginBottom: 7,
  },

  sectionBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#E8F3ED",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 7,
  },

  sectionText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4F8A70",
  },

  tel: {
    fontSize: 14,
    color: "#7B8E86",
  },

  divider: {
    height: 1,
    backgroundColor: "#EDF1EF",
    marginVertical: 15,
  },

  buttonContainer: {
    flexDirection: "row",
    gap: 10,
  },

  editButton: {
    flex: 1,
    height: 43,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF4E5",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#F2D5A9",
  },

  editButtonText: {
    color: "#C47B28",
    fontSize: 14,
    fontWeight: "800",
  },

  deleteButton: {
    flex: 1,
    height: 43,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FDECEC",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#F5C7C7",
  },

  deleteButtonText: {
    color: "#D9534F",
    fontSize: 14,
    fontWeight: "800",
  },
});