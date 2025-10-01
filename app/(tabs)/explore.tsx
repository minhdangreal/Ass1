import React, { useState, useMemo } from 'react';
import { Image, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

type AppItem = {
  key: string;
  title: string;
  description: string;
  icon: any;
};

function Section({ title, items }: { title: string; items: AppItem[] }) {
  if (items.length === 0) return null;
  
  return (
    <View style={styles.sectionContainer}>
      <ThemedText style={styles.sectionHeader} type="defaultSemiBold">
        {title}
      </ThemedText>
      <View style={styles.card}>
        {items.map((it, idx) => (
          <View
            key={it.key}
            style={[
              styles.itemRow,
              idx < items.length - 1 ? styles.itemDivider : undefined,
            ]}
          >
            <View style={styles.itemIconWrap}>
              <Image source={it.icon} style={styles.itemIcon} />
            </View>
            <View style={styles.itemTextContainer}>
              <ThemedText type="defaultSemiBold" style={styles.itemTitle}>
                {it.title}
              </ThemedText>
              {it.description ? (
                <ThemedText style={styles.itemDesc}>{it.description}</ThemedText>
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function AllAppsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const work: AppItem[] = [
    {
      key: 'approve',
      title: 'Approve Now',
      description:
        'Notify managers of pending requests and allow managers to approve/reject requests from internal tools',
      icon: require('@/assets/images/approve.png'),
    },
    {
      key: 'reward',
      title: 'Reward',
      description: 'Send colleagues a thank you note or reward Gold for exceptional contribution',
      icon: require('@/assets/images/reward.png'),
    },
    {
      key: 'discipline',
      title: 'Discipline',
      description:
        'Send a discipline warning to subordinates for violation of codes of conduct',
      icon: require('@/assets/images/discipline.png'),
    },
    {
      key: 'learning',
      title: 'Learning',
      description:
        'View and manage mandatory, registered and suggested learning; check-in and feedback',
      icon: require('@/assets/images/learning.png'),
    },
    {
      key: 'myTasks',
      title: 'My Tasks',
      description: '',
      icon: require('@/assets/images/myTask.png'),
    },
  ];

  const utilities: AppItem[] = [
    { key: 'fptCare', title: 'FPT Care', description: 'FPT Care', icon: require('@/assets/images/fptCare.png') },
    { key: 'events', title: 'Events', description: 'Register, check-in, check-out, feedback to programs', icon: require('@/assets/images/event.png') },
    { key: 'survey', title: 'Survey', description: 'Company-wide or department-wide surveys', icon: require('@/assets/images/survey.png') },
    { key: 'dating', title: 'FPT Dating', description: 'Dating feature.', icon: require('@/assets/images/fptDating.png') },
    { key: 'payslip', title: 'Payslip', description: 'Payslip', icon: require('@/assets/images/payslip.png') },
    { key: 'birthday', title: 'Birthday', description: 'Send and receive birthday wishes on myFPT', icon: require('@/assets/images/birthday.png') },
  ];

  const news: AppItem[] = [
    { key: 'news', title: 'News', description: 'Latest news and notable events around the company', icon: require('@/assets/images/news.png') },
    { key: 'starAve', title: 'Star Ave', description: 'Recognise notable achievements within FPT', icon: require('@/assets/images/starAve.png') },
  ];

  const wiki: AppItem[] = [
    { key: 'employeeInfo', title: 'Employee Info', description: 'Basic, non-confidential employee information', icon: require('@/assets/images/employeeInfo.png') },
  ];

  const game: AppItem[] = [
    { key: 'game', title: 'Game', description: 'Community-engaging games with Gold as rewards', icon: require('@/assets/images/game.png') },
  ];

  // Filter function for search
  const filterItems = (items: AppItem[], query: string) => {
    if (!query.trim()) return items;
    const lowerQuery = query.toLowerCase();
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
    );
  };

  // Memoized filtered results
  const filteredWork = useMemo(() => filterItems(work, searchQuery), [searchQuery]);
  const filteredUtilities = useMemo(() => filterItems(utilities, searchQuery), [searchQuery]);
  const filteredNews = useMemo(() => filterItems(news, searchQuery), [searchQuery]);
  const filteredWiki = useMemo(() => filterItems(wiki, searchQuery), [searchQuery]);
  const filteredGame = useMemo(() => filterItems(game, searchQuery), [searchQuery]);

  // Check if no results found
  const hasResults =
    filteredWork.length > 0 ||
    filteredUtilities.length > 0 ||
    filteredNews.length > 0 ||
    filteredWiki.length > 0 ||
    filteredGame.length > 0;

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View style={styles.searchWrap}>
            <IconSymbol name="magnifyingglass" size={16} color="#9AA0A6" />
            <TextInput
              placeholder="Type feature's name"
              style={styles.searchInput}
              placeholderTextColor="#9AA0A6"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <View style={styles.toggleGrid}>
            <IconSymbol name="square.grid.2x2" size={18} color="#6B7280" />
          </View>
        </View>
        <ThemedText type="title" style={styles.title}>
          All Apps
        </ThemedText>

        {!hasResults && searchQuery.trim() !== '' ? (
          <View style={styles.noResultsContainer}>
            <ThemedText style={styles.noResultsText}>
              No apps found for "{searchQuery}"
            </ThemedText>
          </View>
        ) : (
          <>
            <Section title="WORK" items={filteredWork} />
            <Section title="UTILITIES" items={filteredUtilities} />
            <Section title="NEWS" items={filteredNews} />
            <Section title="WIKI" items={filteredWiki} />
            <Section title="GAME" items={filteredGame} />
          </>
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchWrap: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: '#F0F1F3',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 0,
    color: '#1F2937',
  },
  toggleGrid: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F0F1F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 16,
    marginBottom: 8,
  },
  sectionContainer: {
    marginTop: 12,
  },
  sectionHeader: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  card: {
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },
  itemDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  itemIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemIcon: {
    width: 28,
    height: 28,
    borderRadius: 6,
    resizeMode: 'contain',
  },
  itemTextContainer: {
    flex: 1,
  },
  itemTitle: {
    marginBottom: 2,
  },
  itemDesc: {
    color: '#6B7280',
    fontSize: 13,
    lineHeight: 18,
  },
  noResultsContainer: {
    paddingVertical: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});
