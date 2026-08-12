import Card from "@/components/card";
import api from "@/utils/crud-api";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Phone = {
  id: string;
  name: string;
  sect: string;
  tel: string;
};

export default function Index() {
  const [data, setData] = useState<Phone[]>([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const response = await api.get("phones");
      setData(response.data);
    } catch (err) {
      console.log("ERROR", err);
    }
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Text style={styles.headerIcon}>📱</Text>
        </View>

        <Text style={styles.title}>Student Phones</Text>

        <Text style={styles.subtitle}>
          Manage student contact information
        </Text>
      </View>

      {/* Add Phone Button */}
      <Pressable
        onPress={() => router.push("/addPhone")}
        style={({ pressed }) => [
          styles.addButton,
          pressed && styles.addButtonPressed,
        ]}
      >
        <Text style={styles.addIcon}>＋</Text>
        <Text style={styles.addButtonText}>
          Add New Phone
        </Text>
      </Pressable>

      {/* Section Header */}
      <View style={styles.listHeader}>
        <View>
          <Text style={styles.listTitle}>
            Contact List
          </Text>

          <Text style={styles.listSubtitle}>
            {data.length} {data.length === 1 ? "contact" : "contacts"}
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {data.length}
          </Text>
        </View>
      </View>

      {/* Phone List */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          data.length === 0 && styles.emptyListContent,
        ]}
        renderItem={({ item }) => (
          <Card
            phone={item}
            refresh={getData}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📭</Text>

            <Text style={styles.emptyTitle}>
              No contacts yet
            </Text>

            <Text style={styles.emptyText}>
              Add your first student phone number.
            </Text>

            <Pressable
              onPress={() => router.push("/addPhone")}
              style={styles.emptyButton}
            >
              <Text style={styles.emptyButtonText}>
                + Add Phone
              </Text>
            </Pressable>
          </View>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#EEF5F1",
    paddingTop: 55,
    paddingHorizontal: 20,
  },

  /* ---------------- HEADER ---------------- */

  header: {
    alignItems: "center",
    marginBottom: 24,
  },

  iconBox: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: "#DDEDE4",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  headerIcon: {
    fontSize: 34,
  },

  title: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "800",
    color: "#365E4D",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#7B8E86",
    textAlign: "center",
  },

  /* ---------------- ADD BUTTON ---------------- */

  addButton: {
    height: 54,
    backgroundColor: "#4F8A70",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    borderRadius: 14,
    marginBottom: 25,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },

  addButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  addIcon: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "600",
    marginRight: 7,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  /* ---------------- LIST HEADER ---------------- */

  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 14,
    paddingHorizontal: 3,
  },

  listTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#3F5149",
  },

  listSubtitle: {
    fontSize: 13,
    color: "#8A9A93",
    marginTop: 3,
  },

  countBadge: {
    minWidth: 38,
    height: 38,

    borderRadius: 12,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#DDEDE4",
  },

  countText: {
    color: "#4F8A70",
    fontWeight: "800",
    fontSize: 15,
  },

  /* ---------------- LIST ---------------- */

  listContent: {
    paddingBottom: 30,
  },

  emptyListContent: {
    flexGrow: 1,
  },

  /* ---------------- EMPTY ---------------- */

  emptyContainer: {
    flex: 1,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#FFFFFF",

    borderRadius: 20,

    paddingVertical: 40,
    paddingHorizontal: 25,

    marginTop: 10,
    marginBottom: 30,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  emptyIcon: {
    fontSize: 50,
    marginBottom: 13,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#3F5149",
  },

  emptyText: {
    fontSize: 14,
    color: "#8A9A93",
    textAlign: "center",
    marginTop: 7,
    marginBottom: 20,
  },

  emptyButton: {
    backgroundColor: "#E5F2EB",

    paddingHorizontal: 20,
    paddingVertical: 11,

    borderRadius: 12,
  },

  emptyButtonText: {
    color: "#4F8A70",
    fontWeight: "800",
    fontSize: 14,
  },

});