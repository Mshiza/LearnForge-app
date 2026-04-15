import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SummaryCard {
  id: string;
  title: string;
  content: string;
}

export interface ProcessStep {
  id: string;
  order: number;
  title: string;
  description: string;
}

export interface RealLifeExample {
  id: string;
  scenario: string;
  application: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
}

export interface Course {
  id: string;
  title: string;
  originalContent: string;
  createdAt: number;
  summaryCards: SummaryCard[];
  processSteps: ProcessStep[];
  examples: RealLifeExample[];
  quizzes: QuizQuestion[];
}

interface CourseState {
  courses: Course[];
  addCourse: (title: string, content: string) => Promise<string>;
  deleteCourse: (id: string) => void;
}

// Simple UUID generator since we don't have crypto.randomUUID
const generateId = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

// Mock generation function
const generateMockData = (title: string, content: string): Partial<Course> => {
  // In a real app, this would call an LLM API
  return {
    summaryCards: [
      { id: generateId(), title: 'Key Concept 1', content: `The main idea behind ${title} involves understanding the core principles outlined in the text.` },
      { id: generateId(), title: 'Important Terminology', content: 'Several key terms were introduced that form the foundation of this subject.' },
      { id: generateId(), title: 'Conclusion', content: 'Mastering this topic requires consistent practice and real-world application.' }
    ],
    processSteps: [
      { id: generateId(), order: 1, title: 'Initial Assessment', description: 'Evaluate the current situation and identify the main challenges.' },
      { id: generateId(), order: 2, title: 'Planning Phase', description: 'Develop a structured approach based on the core principles.' },
      { id: generateId(), order: 3, title: 'Execution', description: 'Implement the strategy while monitoring key metrics.' },
      { id: generateId(), order: 4, title: 'Review', description: 'Analyze the outcomes and refine the process for future iterations.' }
    ],
    examples: [
      { id: generateId(), scenario: 'Corporate Environment', application: `Applying ${title} in a corporate setting can streamline workflows and improve team communication.` },
      { id: generateId(), scenario: 'Personal Development', application: 'Using these principles for personal growth helps in setting realistic goals and tracking progress.' }
    ],
    quizzes: [
      {
        id: generateId(),
        question: `What is the primary focus of ${title}?`,
        options: ['Theoretical concepts only', 'Practical application and core principles', 'Historical context', 'Unrelated trivia'],
        correctOptionIndex: 1
      },
      {
        id: generateId(),
        question: 'Which phase comes after Initial Assessment in the standard process?',
        options: ['Review', 'Execution', 'Planning Phase', 'Finalization'],
        correctOptionIndex: 2
      }
    ]
  };
};

export const useCourseStore = create<CourseState>()(
  persist(
    (set, get) => ({
      courses: [],
      addCourse: async (title: string, content: string) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2500));
        
        const generatedData = generateMockData(title, content);
        const newCourse: Course = {
          id: generateId(),
          title,
          originalContent: content,
          createdAt: Date.now(),
          summaryCards: generatedData.summaryCards || [],
          processSteps: generatedData.processSteps || [],
          examples: generatedData.examples || [],
          quizzes: generatedData.quizzes || [],
        };
        
        set((state) => ({ courses: [newCourse, ...state.courses] }));
        return newCourse.id;
      },
      deleteCourse: (id: string) => set((state) => ({ courses: state.courses.filter(c => c.id !== id) }))
    }),
    {
      name: 'course-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);