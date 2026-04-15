import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useCourseStore } from '../store/useCourseStore';
import { colors, spacing, typography, borderRadius } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/Card';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Process'>;
  route: RouteProp<RootStackParamList, 'Process'>;
};

export const ProcessScreen: React.FC<Props> = ({ navigation, route }) => {
  const { id } = route.params;
  const course = useCourseStore((state) => state.courses.find(c => c.id === id));

  if (!course || course.processSteps.length === 0) return null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Process Flow</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {course.processSteps.sort((a, b) => a.order - b.order).map((step, index) => (
          <View key={step.id} style={styles.stepContainer}>
            <View style={styles.timeline}>
              <View style={styles.circle}>
                <Text style={styles.circleText}>{step.order}</Text>
              </View>
              {index !== course.processSteps.length - 1 && <View style={styles.line} />}
            </View>
            <Card style={styles.stepCard}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDesc}>{step.description}</Text>
            </Card>
          </View>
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
  stepContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  timeline: {
    alignItems: 'center',
    marginRight: spacing.md,
    width: 32,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  circleText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: colors.primaryLight,
    marginTop: -4,
    marginBottom: -20,
  },
  stepCard: {
    flex: 1,
    marginTop: 0,
    marginBottom: spacing.lg,
  },
  stepTitle: {
    ...typography.h3,
    fontSize: 18,
    marginBottom: spacing.xs,
  },
  stepDesc: {
    ...typography.body,
    color: colors.textSecondary,
  }
});