import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";
import { coffeeImages } from "../utils/images";

export default function DetailScreen({ route, navigation }) {
  const { coffee } = route.params;
  const insets = useSafeAreaInsets();
  const [selectedSize, setSelectedSize] = useState("M");
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Custom Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail</Text>
          <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={24} 
              color={isFavorite ? "#ED5151" : "#2F2D2C"} 
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Image 
            source={coffeeImages[coffee.image]} 
            style={styles.mainImage} 
            resizeMode="cover"
          />

          <View style={styles.infoSection}>
            <View style={styles.titleRow}>
              <View>
                <Text style={styles.title}>{coffee.name}</Text>
                <Text style={styles.subtitle}>{coffee.subtitle || "Ice/Hot"}</Text>
              </View>
              <View style={styles.iconContainer}>
                <View style={styles.featureIcon}>
                  <MaterialCommunityIcons name="bike-fast" size={20} color="#C67C4E" />
                </View>
                <View style={styles.featureIcon}>
                  <MaterialCommunityIcons name="coffee-outline" size={20} color="#C67C4E" />
                </View>
                <View style={styles.featureIcon}>
                  <MaterialCommunityIcons name="moped" size={20} color="#C67C4E" />
                </View>
              </View>
            </View>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={20} color="#FBBE21" />
              <Text style={styles.ratingText}>{coffee.rating}</Text>
              <Text style={styles.reviewText}>(230)</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.descriptionSection}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.descriptionText} numberOfLines={3}>
                {coffee.desc}
                <Text style={styles.readMoreText}> Read More</Text>
              </Text>
            </View>

            <View style={styles.sizeSection}>
              <Text style={styles.sectionTitle}>Size</Text>
              <View style={styles.sizeRow}>
                {["S", "M", "L"].map((size) => (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.sizeButton,
                      selectedSize === size && styles.sizeButtonActive,
                    ]}
                    onPress={() => setSelectedSize(size)}
                  >
                    <Text
                      style={[
                        styles.sizeText,
                        selectedSize === size && styles.sizeTextActive,
                      ]}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>
        {/* Add padding to the bottom to avoid content being covered by the sticky bar */}
        <View style={{ height: 150 }} />
      </ScrollView>

      {/* Bottom Buy Bar */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>$ {coffee.price}</Text>
        </View>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2F2D2C",
  },
  content: {
    paddingHorizontal: 30,
  },
  mainImage: {
    width: "100%",
    height: 300,
    borderRadius: 16,
  },
  infoSection: {
    marginTop: 20,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2F2D2C",
  },
  subtitle: {
    fontSize: 12,
    color: "#9B9B9B",
    marginTop: 4,
  },
  iconContainer: {
    flexDirection: "row",
  },
  featureIcon: {
    width: 44,
    height: 44,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2F2D2C",
    marginLeft: 5,
  },
  reviewText: {
    fontSize: 12,
    color: "#9B9B9B",
    marginLeft: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#EAEAEA",
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2F2D2C",
    marginBottom: 12,
  },
  descriptionSection: {
    marginBottom: 20,
  },
  descriptionText: {
    fontSize: 14,
    color: "#9B9B9B",
    lineHeight: 22,
  },
  readMoreText: {
    color: "#C67C4E",
    fontWeight: "bold",
  },
  sizeSection: {
    marginBottom: 20,
  },
  sizeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sizeButton: {
    flex: 1,
    height: 44,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#EAEAEA",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
  },
  sizeButtonActive: {
    backgroundColor: "#FFF5EE",
    borderColor: "#C67C4E",
  },
  sizeText: {
    fontSize: 14,
    color: "#2F2D2C",
  },
  sizeTextActive: {
    color: "#C67C4E",
    fontWeight: "bold",
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingTop: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  priceLabel: {
    fontSize: 14,
    color: "#9B9B9B",
  },
  priceValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#C67C4E",
    marginTop: 4,
  },
  buyButton: {
    backgroundColor: "#C67C4E",
    paddingHorizontal: 60,
    paddingVertical: 18,
    borderRadius: 16,
  },
  buyButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});


