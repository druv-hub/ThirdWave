import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MessageCircle, Users, BookOpen, Search } from 'react-native-feather';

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
  badge: {
    backgroundColor: '#2E5266',
    color: '#FFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  therapistCard: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  therapistAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E5E7EB',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  therapistInfo: {
    flex: 1,
  },
  therapistName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  therapistSpecialty: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 4,
  },
  therapistContact: {
    fontSize: 11,
    color: '#2E5266',
    fontWeight: '500',
  },
});

export default function SupportScreen() {
  const [crisisServices] = useState([
    {
      id: '1',
      title: 'Crisis Chat - 24/7',
      description: 'Immediate chat support from trained counselors available right now.',
      badge: 'Available Now',
    },
    {
      id: '2',
      title: 'Crisis Text Line',
      description: 'Text HOME to 741741 for support whenever you need it.',
      badge: 'Text Support',
    },
    {
      id: '3',
      title: 'RAINN Hotline',
      description: '1-800-656-4673 (4673). Confidential support 24/7.',
      badge: 'Phone Support',
    },
  ]);

  const [therapists] = useState([
    {
      id: '1',
      name: 'Dr. Sarah Mitchell',
      specialty: 'Trauma-informed therapy • EMDR',
      rate: '$80/hr',
    },
    {
      id: '2',
      name: 'James Rodriguez, LCSW',
      specialty: 'Cognitive Behavioral Therapy • Grief',
      rate: '$70/hr',
    },
    {
      id: '3',
      name: 'Dr. Elena Kim',
      specialty: 'Safety Planning • Somatic Therapy',
      rate: '$90/hr',
    },
  ]);

  const [supportGroups] = useState([
    {
      id: '1',
      name: 'Survivor Wellness Circle',
      schedule: 'Tuesdays, 7:00 PM EST',
    },
    {
      id: '2',
      name: 'Healing Hearts Group',
      schedule: 'Thursdays, 6:30 PM EST',
    },
  ]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Support & Therapy</Text>
        <Text style={styles.subtitle}>Access 24/7 crisis support and therapy resources</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Crisis Services */}
        <Text style={[styles.sectionTitle, styles.sectionTitle_first]}>Immediate Support</Text>
        {crisisServices.map((service) => (
          <TouchableOpacity key={service.id} style={styles.card} activeOpacity={0.7}>
            <Text style={styles.cardTitle}>{service.title}</Text>
            <Text style={styles.cardDescription}>{service.description}</Text>
            <Text style={styles.badge}>{service.badge}</Text>
          </TouchableOpacity>
        ))}

        {/* Therapists */}
        <Text style={styles.sectionTitle}>Find a Therapist</Text>
        {therapists.map((therapist) => (
          <View key={therapist.id} style={styles.therapistCard}>
            <View style={styles.therapistAvatar}>
              <Users width={24} height={24} color="#9CA3AF" />
            </View>
            <View style={styles.therapistInfo}>
              <Text style={styles.therapistName}>{therapist.name}</Text>
              <Text style={styles.therapistSpecialty}>{therapist.specialty}</Text>
              <Text style={styles.therapistContact}>{therapist.rate} • View Profile</Text>
            </View>
          </View>
        ))}

        {/* Support Groups */}
        <Text style={styles.sectionTitle}>Support Groups</Text>
        {supportGroups.map((group) => (
          <TouchableOpacity key={group.id} style={styles.card} activeOpacity={0.7}>
            <Text style={styles.cardTitle}>{group.name}</Text>
            <Text style={styles.cardDescription}>{group.schedule}</Text>
            <Text style={styles.badge}>Join Now</Text>
          </TouchableOpacity>
        ))}

        {/* Coping Toolkit */}
        <Text style={styles.sectionTitle}>Coping Toolkit</Text>
        <TouchableOpacity style={styles.card} activeOpacity={0.7}>
          <Text style={styles.cardTitle}>Grounding Exercises</Text>
          <Text style={styles.cardDescription}>
            5-4-3-2-1 technique and other evidence-based grounding methods to help you feel present and safe.
          </Text>
          <Text style={styles.badge}>Start Now</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} activeOpacity={0.7}>
          <Text style={styles.cardTitle}>Breathing & Meditation</Text>
          <Text style={styles.cardDescription}>
            Guided breathing exercises and meditation to help calm your nervous system.
          </Text>
          <Text style={styles.badge}>Explore</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
