import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

const EmptyScreen = ({ name }) => (
  <View style={styles.emptyContainer}>
    <Text>{name} Screen</Text>
  </View>
);

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#C67C4E",
        tabBarInactiveTintColor: "#8D8D8D",
        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === "HomeTab") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Favorite") {
            iconName = focused ? "heart" : "heart-outline";
          } else if (route.name === "Cart") {
            iconName = focused ? "bag" : "bag-outline";
          } else if (route.name === "Notifications") {
            iconName = focused ? "notifications" : "notifications-outline";
          }

          return (
            <View style={styles.iconContainer}>
              <Ionicons name={iconName} size={26} color={color} />
              {focused && <View style={styles.activeDot} />}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} />
      <Tab.Screen name="Favorite" component={() => <EmptyScreen name="Favorite" />} />
      <Tab.Screen name="Cart" component={() => <EmptyScreen name="Cart" />} />
      <Tab.Screen name="Notifications" component={() => <EmptyScreen name="Notifications" />} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 100, // Tăng thêm một chút để thoải mái hơn
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    position: "absolute",
    bottom: 0,
    paddingBottom: 30, // Đẩy icon lên xa mép dưới
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 60,
    width: 60,
  },
  activeDot: {
    width: 10,
    height: 5,
    backgroundColor: "#C67C4E",
    borderRadius: 10,
    marginTop: 4,
    position: "absolute",
    bottom: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
  },
});


