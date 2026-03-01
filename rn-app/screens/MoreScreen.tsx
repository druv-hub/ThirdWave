import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch, Modal, FlatList } from 'react-native';
import { Settings, Lock, Globe, Download, LogOut, FileText, AlertCircle } from 'react-native-feather';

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
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
    marginTop: 20,
  },
  sectionTitle_first: {
    marginTop: 0,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2E5266',
  },
  settingLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1F2937',
  },
  settingValue: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  settingContent: {
    flex: 1,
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
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2E5266',
  },
  dangerButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#FEE2E2',
    borderRadius: 6,
    alignItems: 'center',
  },
  dangerButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
  languageItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  languageItemText: {
    fontSize: 13,
    color: '#1F2937',
  },
  selectedLanguage: {
    color: '#2E5266',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingTop: 16,
    maxHeight: '80%',
  },
  modalHeader: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
});

export default function MoreScreen() {
  const [anonymousMode, setAnonymousMode] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const languages = ['English', 'Spanish', 'Mandarin', 'French', 'Tagalog', 'Vietnamese'];

  const legalResources = [
    {
      id: '1',
      title: 'FIR (First Information Report) Guide',
      description: 'Understanding filing a police report in your country and what to expect.',
    },
    {
      id: '2',
      title: 'Court Process Explained',
      description: 'Step-by-step guide to legal proceedings and what to prepare.',
    },
    {
      id: '3',
      title: 'Survivor Rights & Protections',
      description: 'Your legal rights during investigation and court proceedings.',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings & More</Text>
        <Text style={styles.subtitle}>Manage preferences and access resources</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Privacy & Security */}
        <Text style={[styles.sectionTitle, styles.sectionTitle_first]}>Privacy & Security</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingContent}>
            <Text style={styles.settingLabel}>Anonymous Mode</Text>
            <Text style={styles.settingValue}>Hide personal info on all screens</Text>
          </View>
          <Switch
            value={anonymousMode}
            onValueChange={setAnonymousMode}
            trackColor={{ false: '#D1D5DB', true: '#A5D6A7' }}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingContent}>
            <Text style={styles.settingLabel}>Offline Mode</Text>
            <Text style={styles.settingValue}>Use without internet connection</Text>
          </View>
          <Switch
            value={offlineMode}
            onValueChange={setOfflineMode}
            trackColor={{ false: '#D1D5DB', true: '#A5D6A7' }}
          />
        </View>

        {/* Language */}
        <Text style={styles.sectionTitle}>Preferences</Text>

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => setShowLanguageModal(true)}
          activeOpacity={0.7}
        >
          <View style={styles.settingContent}>
            <Text style={styles.settingLabel}>Language</Text>
            <Text style={styles.settingValue}>{selectedLanguage}</Text>
          </View>
          <Globe width={18} height={18} color="#6B7280" />
        </TouchableOpacity>

        {/* Legal Resources */}
        <Text style={styles.sectionTitle}>Legal Resources & Information</Text>
        {legalResources.map((resource) => (
          <TouchableOpacity key={resource.id} style={styles.card} activeOpacity={0.7}>
            <Text style={styles.cardTitle}>{resource.title}</Text>
            <Text style={styles.cardDescription}>{resource.description}</Text>
            <TouchableOpacity style={styles.button} activeOpacity={0.7}>
              <Text style={styles.buttonText}>Learn More</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        {/* Data Management */}
        <Text style={styles.sectionTitle}>Data Management</Text>

        <TouchableOpacity style={styles.card} activeOpacity={0.7}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 }}>
            <Download width={20} height={20} color="#2E5266" style={{ marginRight: 8, marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Export Your Data</Text>
              <Text style={styles.cardDescription}>
                Download a copy of all your documents, safety plans, and records.
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.button} activeOpacity={0.7}>
            <Text style={styles.buttonText}>Export</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Danger Zone */}
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity style={styles.card} activeOpacity={0.7}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 }}>
            <Lock width={20} height={20} color="#DC2626" style={{ marginRight: 8, marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Delete Account & All Data</Text>
              <Text style={styles.cardDescription}>
                Permanently delete your account and all associated data. This cannot be undone.
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.dangerButton} activeOpacity={0.7}>
            <Text style={styles.dangerButtonText}>Delete Permanently</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Version */}
        <View style={{ marginTop: 32, alignItems: 'center', paddingBottom: 24 }}>
          <Text style={{ fontSize: 12, color: '#9CA3AF' }}>SafeSpace v1.0.0</Text>
          <Text style={{ fontSize: 11, color: '#D1D5DB', marginTop: 4 }}>
            Designed with trauma-informed care in mind
          </Text>
        </View>
      </ScrollView>

      {/* Language Modal */}
      <Modal
        visible={showLanguageModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Language</Text>
            </View>
            <FlatList
              data={languages}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.languageItem}
                  onPress={() => {
                    setSelectedLanguage(item);
                    setShowLanguageModal(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.languageItemText,
                      item === selectedLanguage && styles.selectedLanguage,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
