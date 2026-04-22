import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  StatusBar,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import data from "../data/coffee.json";
import { coffeeImages } from "../utils/images";

const { width } = Dimensions.get("window");

const categories = ["All Coffee", "Machiato", "Latte", "Americano", "Cappuccino"];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState("All Coffee");

  const renderCoffeeItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => navigation.navigate("Detail", { coffee: item })}
    >
      <View style={styles.imageContainer}>
        <Image source={coffeeImages[item.image]} style={styles.image} />
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={10} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.coffeeName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.coffeeSubtitle}>{item.subtitle}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.priceText}>$ {item.price}</Text>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Dark Header Section */}
        <LinearGradient
          colors={["#131313", "#313131"]}
          style={[styles.headerSection, { paddingTop: insets.top + 20 }]}
        >
          <View style={styles.locationContainer}>
            <View>
              <Text style={styles.locationLabel}>Location</Text>
              <View style={styles.locationRow}>
                <Text style={styles.locationText}>Bilzen, Tanjungbalai</Text>
                <Ionicons name="chevron-down" size={16} color="#FFF" />
              </View>
            </View>
          </View>

          <View style={styles.searchRow}>
            <View style={styles.searchBar}>
              <Feather
                name="search"
                size={20}
                color="#FFF"
                style={styles.searchIcon}
              />
              <TextInput
                placeholder="Search coffee"
                placeholderTextColor="#989898"
                style={styles.searchInput}
              />
            </View>
            <TouchableOpacity style={styles.filterButton}>
              <Ionicons name="options-outline" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.contentBody}>
          {/* Promo Banner */}
          <View style={styles.promoBanner}>
            <Image
              source={require("../assets/images/Banner 1.png")}
              style={styles.promoBg}
              resizeMode="cover"
            />
            <View style={styles.promoOverlay}>
              <View style={styles.promoBadge}>
                <Text style={styles.promoBadgeText}>Promo</Text>
              </View>
              <View style={styles.promoTitleBackground}>
                <Text style={styles.promoTitle}>Buy one get</Text>
              </View>
              <View style={styles.promoTitleBackground}>
                <Text style={styles.promoTitle}>one FREE</Text>
              </View>
            </View>
          </View>

          {/* Categories */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryItem,
                  selectedCategory === cat && styles.categoryItemActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === cat && styles.categoryTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Coffee Grid */}
          <View style={styles.gridContainer}>
            <FlatList
              data={data}
              renderItem={renderCoffeeItem}
              keyExtractor={(item) => item.id}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={styles.columnWrapper}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },
  headerSection: {
    height: 280,
    paddingHorizontal: 30,
  },
  locationLabel: {
    color: "#B7B7B7",
    fontSize: 12,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
    marginRight: 4,
  },
  searchRow: {
    flexDirection: "row",
    marginTop: 25,
    alignItems: "center",
  },
  searchBar: {
    flex: 1,
    height: 52,
    backgroundColor: "#313131",
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: "#FFF",
    fontSize: 14,
  },
  filterButton: {
    width: 52,
    height: 52,
    backgroundColor: "#C67C4E",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 15,
  },
  contentBody: {
    marginTop: -60,
    paddingHorizontal: 30,
  },
  promoBanner: {
    height: 120,
    borderRadius: 16,
    overflow: "hidden",
    marginVertical: 15,
  },
  promoBg: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  promoOverlay: {
    flex: 1,
    padding: 15,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  promoBadge: {
    backgroundColor: "#ED5151",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  promoBadgeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  promoTitle: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "600",
    lineHeight: 32,
  },
  promoTitleBackground: {
    alignSelf: "flex-start",
  },
  categoriesContainer: {
    paddingVertical: 10,
    marginBottom: 15,
  },
  categoryItem: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#EDEDED",
    marginRight: 10,
  },
  categoryItemActive: {
    backgroundColor: "#C67C4E",
  },
  categoryText: {
    color: "#2F2D2C",
    fontSize: 14,
    fontWeight: "500",
  },
  categoryTextActive: {
    color: "#FFF",
    fontWeight: "600",
  },
  gridContainer: {
    marginBottom: 120,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 20,
  },
  card: {
    width: (width - 80) / 2,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 8,
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 130,
    borderRadius: 12,
  },
  ratingBadge: {
    position: "absolute",
    top: 0,
    left: 0,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderTopLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  ratingText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "bold",
    marginLeft: 4,
  },
  cardContent: {
    marginTop: 10,
    paddingHorizontal: 4,
  },
  coffeeName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2F2D2C",
  },
  coffeeSubtitle: {
    fontSize: 12,
    color: "#9B9B9B",
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  priceText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2F2D2C",
  },
  addButton: {
    width: 32,
    height: 32,
    backgroundColor: "#C67C4E",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});

