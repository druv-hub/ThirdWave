import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Cloud, CloudRain, Wind } from 'react-native-feather';

interface EmergencyExitModalProps {
  visible: boolean;
  onClose: () => void;
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },
  decoyContainer: {
    flex: 1,
    backgroundColor: '#87CEEB',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  weatherContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1E3A5F',
    marginBottom: 16,
  },
  weatherDescription: {
    fontSize: 18,
    color: '#2E5266',
    marginBottom: 8,
  },
  temperature: {
    fontSize: 48,
    fontWeight: '300',
    color: '#1E3A5F',
    marginBottom: 24,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#2E5266',
    marginTop: 8,
  },
  backButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '600',
  },
  helpText: {
    marginTop: 16,
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
    marginBottom: 8,
  },
});

export default function EmergencyExitModal({ visible, onClose }: EmergencyExitModalProps) {
  const [showHelpOptions, setShowHelpOptions] = useState(false);

  const handleHelpPress = () => {
    setShowHelpOptions(!showHelpOptions);
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.decoyContainer}>
          <View style={styles.weatherContainer}>
            <Text style={styles.title}>Weather Forecast</Text>
            <Text style={styles.weatherDescription}>Partly Cloudy</Text>
            <Text style={styles.temperature}>72°F</Text>

            <View style={styles.detailsContainer}>
              <View style={styles.detailItem}>
                <Cloud width={32} height={32} color="#1E3A5F" />
                <Text style={styles.detailLabel}>Cloud Cover</Text>
              </View>
              <View style={styles.detailItem}>
                <Wind width={32} height={32} color="#1E3A5F" />
                <Text style={styles.detailLabel}>Wind</Text>
              </View>
              <View style={styles.detailItem}>
                <CloudRain width={32} height={32} color="#1E3A5F" />
                <Text style={styles.detailLabel}>Rain</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.backButton}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>

            <Text style={styles.helpText}>
              If you need to discreetly exit this app, you can click the back button above.
            </Text>
            <Text style={styles.helpText}>
              Crisis helplines available on the main app.
            </Text>

            <TouchableOpacity
              onPress={handleHelpPress}
              style={{ marginTop: 16 }}
            >
              <Text style={{ ...styles.helpText, color: '#4A90E2', fontWeight: '600' }}>
                {showHelpOptions ? 'Hide Help' : 'Need Immediate Help?'}
              </Text>
            </TouchableOpacity>

            {showHelpOptions && (
              <View style={{ marginTop: 16, paddingHorizontal: 16 }}>
                <Text style={{ ...styles.helpText, color: '#1F2937', marginBottom: 8 }}>
                  24/7 Crisis Support:
                </Text>
                <Text style={{ ...styles.helpText, color: '#2E5266', fontWeight: '600' }}>
                  National Helpline: 1-800-656-HOPE
                </Text>
                <Text style={{ ...styles.helpText, color: '#2E5266', fontWeight: '600' }}>
                  Text HOME to 741741
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}
