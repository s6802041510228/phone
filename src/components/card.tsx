import { Link } from "expo-router";
import { useState } from "react";
import {
  Modal,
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
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const delPhone = async () => {
    try {
      setDeleting(true);

      await api.delete(`phones/${phone.id}`);

      setShowDeleteModal(false);

      refresh();
    } catch (err) {
      console.log("Delete error:", err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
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
            onPress={() => setShowDeleteModal(true)}
            style={styles.deleteButton}
            activeOpacity={0.8}
          >
            <Text style={styles.deleteButtonText}>
              🗑️ Delete
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={showDeleteModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.warningIcon}>
              <Text style={styles.warningText}>!</Text>
            </View>

            <Text style={styles.modalTitle}>
              Delete this contact?
            </Text>

            <Text style={styles.modalMessage}>
              {phone.name} will be permanently removed from the student directory.
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelModalButton}
                activeOpacity={0.8}
                onPress={() => setShowDeleteModal(false)}
                disabled={deleting}
              >
                <Text style={styles.cancelModalText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.confirmDeleteButton,
                  deleting && styles.disabledButton,
                ]}
                activeOpacity={0.8}
                onPress={delPhone}
                disabled={deleting}
              >
                <Text style={styles.confirmDeleteText}>
                  {deleting ? "Deleting..." : "Delete"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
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

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(28, 36, 32, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  modalContainer: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFCF8",
    borderRadius: 30,
    paddingHorizontal: 28,
    paddingTop: 38,
    paddingBottom: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
  },

  warningIcon: {
    width: 74,
    height: 74,
    borderRadius: 24,
    backgroundColor: "#F9E1DD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
  },

  warningText: {
    fontSize: 38,
    fontWeight: "900",
    color: "#A65A50",
  },

  modalTitle: {
    fontSize: 25,
    fontWeight: "900",
    color: "#34483E",
    textAlign: "center",
    marginBottom: 14,
  },

  modalMessage: {
    fontSize: 15,
    lineHeight: 23,
    color: "#6F7D76",
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 5,
  },

  modalButtons: {
    width: "100%",
    flexDirection: "row",
    gap: 12,
  },

  cancelModalButton: {
    flex: 1,
    height: 56,
    backgroundColor: "#F3EFE5",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E4DDD0",
  },

  cancelModalText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#4E5E56",
  },

  confirmDeleteButton: {
    flex: 1.35,
    height: 56,
    backgroundColor: "#A3564D",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  confirmDeleteText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  disabledButton: {
    opacity: 0.6,
  },
});  //last version