import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useCourseStore } from '../store/useCourseStore';
import { colors, spacing, typography, borderRadius } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withSpring, useSharedValue, interpolate } from 'react-native-reanimated';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Cards'>;
  route: RouteProp<RootStackParamList, 'Cards'>;
};

const { width } = Dimensions.get('window');

export const CardsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { id } = route.params;
  const course = useCourseStore((state) => state.courses.find(c => c.id === id));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const spin = useSharedValue(0);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(spin.value, [0, 1], [0, 180]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spinVal}deg` }
      ],
      backfaceVisibility: 'hidden',
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(spin.value, [0, 1], [180, 360]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spinVal}deg` }
      ],
      backfaceVisibility: 'hidden',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    };
  });

  if (!course || course.summaryCards.length === 0) return null;

  const cards = course.summaryCards;
  const currentCard = cards[currentIndex];

  const handleFlip = () => {
    spin.value = withSpring(isFlipped ? 0 : 1, { damping: 15, stiffness: 100 });
    setIsFlipped(!isFlipped);
  };

  const nextCard = () => {
    if (currentIndex < cards.length - 1) {
      if (isFlipped) {
        spin.value = 0;
        setIsFlipped(false);
        setTimeout(() => setCurrentIndex(prev => prev + 1), 150);
      } else {
        setCurrentIndex(prev => prev + 1);
      }
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      if (isFlipped) {
        spin.value = 0;
        setIsFlipped(false);
        setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
      } else {
        setCurrentIndex(prev => prev - 1);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Summary Cards</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.progress}>
        {currentIndex + 1} / {cards.length}
      </Text>

      <View style={styles.cardContainer}>
        <TouchableOpacity activeOpacity={1} onPress={handleFlip} style={styles.cardWrapper}>
          <Animated.View style={[styles.card, styles.cardFront, frontAnimatedStyle]}>
            <Text style={styles.cardTitle}>{currentCard.title}</Text>
            <Text style={styles.tapToFlip}>Tap to flip</Text>
          </Animated.View>
          
          <Animated.View style={[styles.card, styles.cardBack, backAnimatedStyle]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
              <Text style={styles.cardContent}>{currentCard.content}</Text>
            </ScrollView>
          </Animated.View>
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.controlButton, currentIndex === 0 && styles.disabledButton]} 
          onPress={prevCard}
          disabled={currentIndex === 0}
        >
          <Ionicons name="chevron-back" size={32} color={currentIndex === 0 ? colors.border : colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.controlButton, currentIndex === cards.length - 1 && styles.disabledButton]} 
          onPress={nextCard}
          disabled={currentIndex === cards.length - 1}
        >
          <Ionicons name="chevron-forward" size={32} color={currentIndex === cards.length - 1 ? colors.border : colors.primary} />
        </TouchableOpacity>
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
  headerTitle: {
    ...typography.h3,
  },
  progress: {
    textAlign: 'center',
    ...typography.bodySmall,
    marginTop: spacing.md,
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  cardWrapper: {
    width: width - spacing.xl * 2,
    height: (width - spacing.xl * 2) * 1.4,
  },
  card: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardFront: {
    backgroundColor: colors.surface,
  },
  cardBack: {
    backgroundColor: colors.primaryLight,
    justifyContent: 'flex-start',
  },
  cardTitle: {
    ...typography.h2,
    textAlign: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  cardContent: {
    ...typography.body,
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'center',
    color: colors.text,
  },
  tapToFlip: {
    position: 'absolute',
    bottom: spacing.xl,
    ...typography.caption,
    color: colors.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingBottom: spacing.xxl,
  },
  controlButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  disabledButton: {
    backgroundColor: colors.background,
    elevation: 0,
    shadowOpacity: 0,
  }
});