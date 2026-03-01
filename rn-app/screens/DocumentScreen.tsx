import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Modal, Switch } from 'react-native';
import { FileText, Plus, Lock, Eye, EyeOff, Calendar } from 'react-native-feather';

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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E5266',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#2E5266',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#2E5266',
  },
  documentCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2E5266',
  },
  documentDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  documentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  documentPreview: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 8,
  },
  documentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  privacyText: {
    fontSize: 11,
    color: '#6B7280',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 13,
    color: '#9CA3AF',
  },
});

export default function DocumentScreen() {
  const [activeTab, setActiveTab] = useState<'saved' | 'draft'>('saved');
  const [documents, setDocuments] = useState([
    {
      id: '1',
      title: 'Incident - March 1, 2024',
      date: 'Mar 1, 2024, 2:30 PM',
      preview: 'Witnessed threatening behavior at workplace. Three colleagues present...',
      isPrivate: true,
    },
    {
      id: '2',
      title: 'Incident - February 28, 2024',
      date: 'Feb 28, 2024, 5:15 PM',
      preview: 'Email exchange documenting safety concerns. Attached screenshots...',
      isPrivate: false,
    },
  ]);

  const savedDocuments = documents.filter(doc => true);
  const draftDocuments = documents.filter(doc => false);
  const displayDocuments = activeTab === 'saved' ? savedDocuments : draftDocuments;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Document & Records</Text>
        <Text style={styles.subtitle}>Record incidents safely with timestamps and privacy controls</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
          <Plus width={18} height={18} color="#FFF" />
          <Text style={styles.addButtonText}>New Document</Text>
        </TouchableOpacity>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'saved' && styles.activeTab]}
            onPress={() => setActiveTab('saved')}
          >
            <Text style={[styles.tabText, activeTab === 'saved' && styles.activeTabText]}>
              Saved ({savedDocuments.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'draft' && styles.activeTab]}
            onPress={() => setActiveTab('draft')}
          >
            <Text style={[styles.tabText, activeTab === 'draft' && styles.activeTabText]}>
              Drafts ({draftDocuments.length})
            </Text>
          </TouchableOpacity>
        </View>

        {displayDocuments.length > 0 ? (
          displayDocuments.map((doc) => (
            <TouchableOpacity key={doc.id} style={styles.documentCard} activeOpacity={0.7}>
              <Text style={styles.documentDate}>{doc.date}</Text>
              <Text style={styles.documentTitle}>{doc.title}</Text>
              <Text style={styles.documentPreview} numberOfLines={2}>
                {doc.preview}
              </Text>
              <View style={styles.documentFooter}>
                <View style={styles.privacy}>
                  {doc.isPrivate ? (
                    <Lock width={14} height={14} color="#6B7280" />
                  ) : (
                    <Eye width={14} height={14} color="#6B7280" />
                  )}
                  <Text style={styles.privacyText}>
                    {doc.isPrivate ? 'Private' : 'Shareable'}
                  </Text>
                </View>
                <Text style={{ fontSize: 12, color: '#9CA3AF' }}>Edit</Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <FileText width={40} height={40} color="#D1D5DB" />
            </View>
            <Text style={styles.emptyText}>No {activeTab} documents</Text>
            <Text style={styles.emptySubtext}>
              {activeTab === 'saved'
                ? 'Start documenting your experiences'
                : 'Your draft documents will appear here'}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
