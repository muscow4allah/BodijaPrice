import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

const HomeScreen = () => {
  const categories = [
    { id: 'category-grains', name: 'Grains' },
    { id: 'category-seeds', name: 'Seeds' },
    { id: 'category-vegetables', name: 'Vegetables' },
    { id: 'category-fruits', name: 'Fruits' },
    // Add more categories as needed
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Other sections can be added here */}

      <View data-spec-id="categories-section" style={styles.section}>
        <View data-spec-id="UozRGCscaJUspkw7" style={styles.header}>
          <Text data-spec-id="4it2UTvO8adglH91" style={styles.title}>Shop by Category</Text>
          <TouchableOpacity data-spec-id="view-all-categories">
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <View data-spec-id="3sy5nyPNVlfiQvDf" style={styles.grid}>
          {categories.map((category) => (
            <TouchableOpacity key={category.id} data-spec-id={category.id} style={styles.categoryCard}>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Other sections */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  section: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  viewAll: {
    color: '#007AFF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: '#f0f0f0',
    padding: 16,
    marginBottom: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 16,
  },
});

export default HomeScreen;