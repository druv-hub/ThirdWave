import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AlertCircle, FileText, Users, Lock, Settings } from 'react-native-feather';
import { useNavigation } from '@react-navigation/native';
import EmergencyExitModal from '../components/EmergencyExitModal';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFB',
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  crisisButton: {
    backgroundColor: '#DC2626',
    padding: 32,
    borderRadius: 20,
    marginBottom: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  crisisButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
    marginBottom: 4,
  },
  crisisButtonSubtext: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  gridContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  gridItem: {
    width: '48%',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  gridItemTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1F2937',
    marginTop: 8,
    marginBottom: 4,
  },
  gridItemSubtitle: {
    fontSize: 11,
    color: '#6B7280',
  },
  infoBox: {
    backgroundColor: 'rgba(107, 114, 128, 0.1)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(107, 114, 128, 0.2)',
  },
  infoBoxTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 6,
  },
  infoBoxText: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
  },
});

export default function HomeScreen() {
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const navigation = useNavigation();
  const nav: any = navigation;

  return (
    <>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome</Text>
            <Text style={styles.subtitle}>You are safe here. Take your time.</Text>
          </View>

          {/* Crisis Button */}
          <TouchableOpacity
            style={styles.crisisButton}
            onPress={() => setShowEmergencyModal(true)}
            activeOpacity={0.8}
          >
            <AlertCircle width={32} height={32} color="#FFF" style={{ marginBottom: 8 }} />
            <Text style={styles.crisisButtonText}>I Need Help Now</Text>
            <Text style={styles.crisisButtonSubtext}>Crisis support available 24/7</Text>
          </TouchableOpacity>

          {/* Quick Access Grid */}
          <View style={styles.gridContainer}>
            <TouchableOpacity
              style={styles.gridItem}
              onPress={() => nav.navigate('Document')}
              activeOpacity={0.7}
            >
              <FileText width={24} height={24} color="#2E5266" />
              <Text style={styles.gridItemTitle}>Document an Incident</Text>
              <Text style={styles.gridItemSubtitle}>Record and store safely</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.gridItem}
              onPress={() => nav.navigate('Support')}
              activeOpacity={0.7}
            >
              <Users width={24} height={24} color="#2E5266" />
              <Text style={styles.gridItemTitle}>Talk to Someone</Text>
              <Text style={styles.gridItemSubtitle}>Therapy & support groups</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.gridItem}
              onPress={() => nav.navigate('Safety')}
              activeOpacity={0.7}
            >
              <Lock width={24} height={24} color="#2E5266" />
              <Text style={styles.gridItemTitle}>Safety Plan</Text>
              <Text style={styles.gridItemSubtitle}>Create your protection plan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.gridItem}
              onPress={() => nav.navigate('More')}
              activeOpacity={0.7}
            >
              <Settings width={24} height={24} color="#2E5266" />
              <Text style={styles.gridItemTitle}>Settings</Text>
              <Text style={styles.gridItemSubtitle}>Language & privacy</Text>
            </TouchableOpacity>
          </View>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxTitle}>Your Privacy Matters</Text>
            <Text style={styles.infoBoxText}>
              No automatic reporting. Full control over what you share. End-to-end encryption on sensitive data.
            </Text>
          </View>
        </ScrollView>
      </View>

      {/* Emergency Exit Modal */}
      <EmergencyExitModal
        visible={showEmergencyModal}
        onClose={() => setShowEmergencyModal(false)}
      />
    </>
  );
}
