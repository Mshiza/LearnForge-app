import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useCourseStore } from '../store/useCourseStore';
import { colors, spacing, typography, borderRadius } from '../theme';
import { Card } from '../components/Card';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const courses = useCourseStore((state) => state.courses);

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="book-outline" size={64} color={colors.textSecondary} />
      <Text style={styles.emptyTitle}>No courses yet</Text>
      <Text style={styles.emptyText}>Tap the + button to create your first study guide from any content.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Library</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('Create')}
        >
          <Ionicons name="add" size={24} color={colors.surface} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('CourseDetail', { id: item.id })}>
            <Card style={styles.courseCard}>
              <Text style={styles.courseTitle}>{item.title}</Text>
              <Text style={styles.courseDate}>
                Created {new Date(item.createdAt).toLocaleDateString()}
              </Text>
              <View style={styles.statsContainer}>
                <View style={styles.statBadge}>
                  <Ionicons name="card-outline" size={14} color={colors.primary} />
                  <Text style={styles.statText}>{item.summaryCards.length}</Text>
                </View>
                <View style={styles.statBadge}>
                  <Ionicons name="list-outline" size={14} color={colors.primary} />
                  <Text style={styles.statText}>{item.processSteps.length}</Text>
                </View>
                <View style={styles.statBadge}>
                  <Ionicons name="help-circle-outline" size={14} color={colors.primary} />
                  <Text style={styles.statText}>{item.quizzes.length}</Text>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.h1,
  },
  addButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    padding: spacing.lg,
    flexGrow: 1,
  },
  courseCard: {
    marginBottom: spacing.md,
  },
  courseTitle: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  courseDate: {
    ...typography.caption,
    marginBottom: spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    gap: 4,
  },
  statText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyTitle: {
    ...typography.h2,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    paddingHorizontal: spacing.xl,
  },
});