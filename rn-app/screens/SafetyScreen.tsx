import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Shield, MapPin, Phone, AlertCircle, CheckCircle } from 'react-native-feather';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFB',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  scrollContent: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
    marginTop: 20,
  },
  sectionTitle_first: {
    marginTop: 0,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2E5266',
  },
  checklistItemChecked: {
    borderLeftColor: '#10B981',
    backgroundColor: '#F0FDF4',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkboxText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  itemText: {
    flex: 1,
    fontSize: 13,
    color: '#1F2937',
    lineHeight: 18,
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2E5266',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 8,
  },
  addButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
    marginTop: 8,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2E5266',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2E5266',
  },
  contactIcon: {
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },
  contactNumber: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyIcon: {
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
});

export default function SafetyScreen() {
  const [riskItems, setRiskItems] = useState([
    { id: '1', text: 'Home is safe', checked: true },
    { id: '2', text: 'Have emergency contacts', checked: true },
    { id: '3', text: 'Safety plan discussed with someone', checked: false },
    { id: '4', text: 'Know location of nearest shelter', checked: false },
    { id: '5', text: 'Have important documents stored safely', checked: false },
  ]);

  const [emergencyContacts] = useState([
    { id: '1', name: 'Mom (Safe)', number: '555-0101' },
    { id: '2', name: 'Best Friend Sarah', number: '555-0102' },
    { id: '3', name: 'Trusted Coworker', number: '555-0103' },
  ]);

  const [shelters] = useState([
    {
      id: '1',
      name: 'Safe Haven Shelter',
      distance: '2.3 km away',
      beds: '24-hour available',
    },
    {
      id: '2',
      name: 'Community Support House',
      distance: '4.8 km away',
      beds: 'Women & families',
    },
  ]);

  const toggleRiskItem = (id: string) => {
    setRiskItems(items =>
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Safety Planning</Text>
        <Text style={styles.subtitle}>Create and maintain your personal safety plan</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Risk Checklist */}
        <Text style={[styles.sectionTitle, styles.sectionTitle_first]}>Safety Checklist</Text>
        {riskItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.checklistItem, item.checked && styles.checklistItemChecked]}
            onPress={() => toggleRiskItem(item.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
              {item.checked && <Text style={styles.checkboxText}>✓</Text>}
            </View>
            <Text style={styles.itemText}>{item.text}</Text>
          </TouchableOpacity>
        ))}

        {/* Emergency Contacts */}
        <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        {emergencyContacts.length > 0 ? (
          emergencyContacts.map((contact) => (
            <View key={contact.id} style={styles.contactCard}>
              <View style={styles.contactIcon}>
                <Phone width={20} height={20} color="#2E5266" />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactNumber}>{contact.number}</Text>
              </View>
              <Text style={{ fontSize: 12, color: '#9CA3AF' }}>Call</Text>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No emergency contacts added</Text>
          </View>
        )}
        <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
          <Text style={styles.addButtonText}>+ Add Emergency Contact</Text>
        </TouchableOpacity>

        {/* Nearby Shelters */}
        <Text style={styles.sectionTitle}>Nearby Shelters & Resources</Text>
        {shelters.map((shelter) => (
          <TouchableOpacity key={shelter.id} style={styles.card} activeOpacity={0.7}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
              <MapPin width={20} height={20} color="#2E5266" style={{ marginRight: 8, marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{shelter.name}</Text>
                <Text style={styles.cardDescription}>{shelter.distance}</Text>
                <Text style={styles.cardDescription}>{shelter.beds}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Safety Resources */}
        <Text style={styles.sectionTitle}>Resources & Information</Text>
        <TouchableOpacity style={styles.card} activeOpacity={0.7}>
          <Text style={styles.cardTitle}>Safety Planning Guide</Text>
          <Text style={styles.cardDescription}>
            Step-by-step guide to creating a comprehensive safety plan tailored to your situation.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} activeOpacity={0.7}>
          <Text style={styles.cardTitle}>Know Your Rights</Text>
          <Text style={styles.cardDescription}>
            Information about restraining orders, legal protections, and your rights.
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
