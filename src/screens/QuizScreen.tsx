import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useCourseStore } from '../store/useCourseStore';
import { colors, spacing, typography, borderRadius } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components/Button';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Quiz'>;
  route: RouteProp<RootStackParamList, 'Quiz'>;
};

export const QuizScreen: React.FC<Props> = ({ navigation, route }) => {
  const { id } = route.params;
  const course = useCourseStore((state) => state.courses.find(c => c.id === id));
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!course || course.quizzes.length === 0) return null;

  const questions = course.quizzes;
  const currentQuestion = questions[currentQuestionIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === currentQuestion.correctOptionIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="close" size={28} color={colors.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.resultContainer}>
          <Ionicons 
            name={score === questions.length ? "trophy" : "star"} 
            size={80} 
            color={colors.warning} 
            style={styles.resultIcon}
          />
          <Text style={styles.resultTitle}>Quiz Complete!</Text>
          <Text style={styles.resultScore}>You scored {score} out of {questions.length}</Text>
          
          <View style={styles.resultActions}>
            <Button title="Try Again" onPress={resetQuiz} style={styles.actionButton} />
            <Button title="Done" variant="outline" onPress={() => navigation.goBack()} style={styles.actionButton} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.progressText}>
          Question {currentQuestionIndex + 1} of {questions.length}
        </Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.progressBar}>
        <View 
          style={[
            styles.progressFill, 
            { width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }
          ]} 
        />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === index;
            const isCorrect = index === currentQuestion.correctOptionIndex;
            
            let optionStyle = styles.option;
            let textStyle = styles.optionText;
            
            if (isAnswered) {
              if (isCorrect) {
                optionStyle = [styles.option, styles.optionCorrect];
                textStyle = [styles.optionText, styles.textCorrect];
              } else if (isSelected) {
                optionStyle = [styles.option, styles.optionIncorrect];
                textStyle = [styles.optionText, styles.textIncorrect];
              }
            } else if (isSelected) {
              optionStyle = [styles.option, styles.optionSelected];
            }

            return (
              <TouchableOpacity
                key={index}
                style={optionStyle}
                onPress={() => handleSelectOption(index)}
                disabled={isAnswered}
              >
                <Text style={textStyle}>{option}</Text>
                {isAnswered && isCorrect && (
                  <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <Ionicons name="close-circle" size={24} color={colors.error} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title={currentQuestionIndex === questions.length - 1 ? "Finish" : "Next Question"} 
          onPress={handleNext}
          disabled={!isAnswered}
        />
      </View>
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
  progressText: {
    ...typography.bodySmall,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    width: '100%',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  content: {
    padding: spacing.lg,
    flexGrow: 1,
  },
  questionText: {
    ...typography.h2,
    marginBottom: spacing.xl,
    marginTop: spacing.md,
  },
  optionsContainer: {
    gap: spacing.md,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  optionCorrect: {
    borderColor: colors.success,
    backgroundColor: '#D1FAE5',
  },
  optionIncorrect: {
    borderColor: colors.error,
    backgroundColor: '#FEE2E2',
  },
  optionText: {
    ...typography.body,
    flex: 1,
    marginRight: spacing.sm,
  },
  textCorrect: {
    color: '#065F46',
    fontWeight: 'bold',
  },
  textIncorrect: {
    color: '#991B1B',
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  resultIcon: {
    marginBottom: spacing.lg,
  },
  resultTitle: {
    ...typography.h1,
    marginBottom: spacing.sm,
  },
  resultScore: {
    ...typography.h3,
    color: colors.textSecondary,
    marginBottom: spacing.xxl,
  },
  resultActions: {
    width: '100%',
    gap: spacing.md,
  },
  actionButton: {
    width: '100%',
  }
});