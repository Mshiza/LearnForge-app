import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useCourseStore } from '../store/useCourseStore';
import { colors, spacing, typography } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/Card';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Examples'>;
  route: RouteProp<RootStackParamList, 'Examples'>;
};

export const ExamplesScreen: React.FC<Props> = ({ navigation, route }) => {
  const { id } = route.params;
  const course = useCourseStore((state) => state.courses.find(c => c.id === id));

  if (!course || course.examples.length === 0) return null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Real Life Examples</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {course.examples.map((example) => (
          <Card key={example.id} style={styles.exampleCard}>
            <View style={styles.scenarioHeader}>
              <Ionicons name="business-outline" size={20} color={colors.primary} />
              <Text style={styles.scenarioTitle}>{example.scenario}</Text>
            </View>
            <View style={styles.divider} />
            <Text style={styles.application}>{example.application}</Text>
          </Card>
        ))}
      </ScrollView>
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
    paddingVertical: spacing.sm,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.h3,
  },
  content: {
    padding: spacing.lg,
  },
  exampleCard: {
    marginBottom: spacing.lg,
  },
  scenarioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  scenarioTitle: {
    ...typography.h3,
    fontSize: 18,
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  application: {
    ...typography.body,
    lineHeight: 24,
  }
});