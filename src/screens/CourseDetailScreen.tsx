import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useCourseStore } from '../store/useCourseStore';
import { colors, spacing, typography, borderRadius } from '../theme';
import { Card } from '../components/Card';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CourseDetail'>;
  route: RouteProp<RootStackParamList, 'CourseDetail'>;
};

export const CourseDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { id } = route.params;
  const course = useCourseStore((state) => state.courses.find(c => c.id === id));
  const deleteCourse = useCourseStore((state) => state.deleteCourse);

  if (!course) {
    return (
      <View style={styles.errorContainer}>
        <Text>Course not found</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete Course',
      'Are you sure you want to delete this course?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            deleteCourse(course.id);
            navigation.goBack();
          }
        }
      ]
    );
  };

  const modules = [
    {
      id: 'cards',
      title: 'Summary Cards',
      description: 'Quick review of key concepts',
      icon: 'albums-outline',
      color: '#3B82F6',
      count: course.summaryCards.length,
      route: 'Cards' as const
    },
    {
      id: 'process',
      title: 'Process Flow',
      description: 'Step-by-step breakdowns',
      icon: 'git-network-outline',
      color: '#10B981',
      count: course.processSteps.length,
      route: 'Process' as const
    },
    {
      id: 'examples',
      title: 'Real Life Examples',
      description: 'Practical applications',
      icon: 'briefcase-outline',
      color: '#F59E0B',
      count: course.examples.length,
      route: 'Examples' as const
    },
    {
      id: 'quiz',
      title: 'Practice Quiz',
      description: 'Test your knowledge',
      icon: 'help-circle-outline',
      color: '#8B5CF6',
      count: course.quizzes.length,
      route: 'Quiz' as const
    }
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash-outline" size={24} color={colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.date}>Created {new Date(course.createdAt).toLocaleDateString()}</Text>

        <View style={styles.grid}>
          {modules.map((mod) => (
            <TouchableOpacity 
              key={mod.id} 
              style={styles.gridItem}
              onPress={() => navigation.navigate(mod.route, { id: course.id })}
            >
              <Card style={styles.moduleCard}>
                <View style={[styles.iconContainer, { backgroundColor: `${mod.color}20` }]}>
                  <Ionicons name={mod.icon as any} size={32} color={mod.color} />
                </View>
                <Text style={styles.moduleTitle}>{mod.title}</Text>
                <Text style={styles.moduleDesc}>{mod.description}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{mod.count} items</Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  backButton: {
    padding: spacing.xs,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.xs,
  },
  date: {
    ...typography.bodySmall,
    marginBottom: spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
  gridItem: {
    width: '50%',
    padding: spacing.sm,
  },
  moduleCard: {
    height: 180,
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  moduleTitle: {
    ...typography.h3,
    fontSize: 16,
    marginBottom: spacing.xs,
  },
  moduleDesc: {
    ...typography.caption,
    marginBottom: spacing.sm,
  },
  badge: {
    backgroundColor: colors.border,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.round,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  }
});