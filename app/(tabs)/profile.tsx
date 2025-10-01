import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

function Row({ iconName, title }: { iconName: any; title: string }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <View style={styles.rowIconWrap}>
          <IconSymbol name={iconName} size={24} color="#3B82F6" />
        </View>
        <ThemedText style={styles.rowTitle}>{title}</ThemedText>
      </View>
      <IconSymbol name="chevron.right" size={20} color="#D1D5DB" />
    </View>
  );
}

export default function ProfileScreen() {
  return (
    <ThemedView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/images/react-logo.png')}
          style={{ width: 1, height: 1, opacity: 0 }}
        />
      </View>
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarInitial}>K</ThemedText>
        </View>
        <View style={styles.cameraBadge}>
          <IconSymbol name="camera" size={16} color="#6B7280" />
        </View>
      </View>

      <View style={styles.nameBlock}>
        <ThemedText type="defaultSemiBold" style={styles.nameFaded}>Phạm Quang Khang (KHANGPQ3)</ThemedText>
        <ThemedText style={styles.subName}>(BM SE)</ThemedText>
      </View>

      <View style={styles.cardContainer}>
        <Row iconName="person" title="My Profile" />
        <View style={styles.separator} />
        <Row iconName="gear" title="Settings" />
        <View style={styles.separator} />
        <Row iconName="lifepreserver" title="Support" />
        <View style={styles.separator} />
        <Row iconName="questionmark.circle" title="FAQ" />
        <View style={styles.separator} />
        <Row iconName="wrench.and.screwdriver" title="Admin" />
        <View style={styles.separator} />
        <Row iconName="power" title="Logout" />
      </View>

      <View style={styles.footerNote}>
        <ThemedText style={styles.footerText}>myFPT Version 5.9.10</ThemedText>
        <ThemedText style={styles.footerText}>Copyright @ FPT Software 2021</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 150,
    backgroundColor: '#5B9BF3',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  avatarWrap: {
    alignItems: 'center',
    marginTop: -50,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#D6EBFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  avatarInitial: {
    fontSize: 48,
    color: '#3B9EFF',
    fontWeight: '600',
  },
  cameraBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: '34%',
    bottom: 0,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    borderWidth: 2,
    borderColor: '#F5F5F5',
  },
  nameBlock: {
    alignItems: 'center',
    marginTop: 16,
  },
  nameFaded: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
  },
  subName: {
    color: '#9CA3AF',
    marginTop: 4,
    fontSize: 14,
    fontWeight: '400',
  },
  cardContainer: {
    marginTop: 24,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '400',
  },
  separator: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 56,
  },
  footerNote: {
    marginTop: 32,
    gap: 4,
    marginBottom: 24,
  },
  footerText: {
    textAlign: 'center',
    color: '#D1D5DB',
    fontSize: 11,
    fontWeight: '400',
  },
});
