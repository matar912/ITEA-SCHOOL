// data/coursesData.ts
export interface Course {
  id: string;
  title: string;
  chapter?: string;
  progress?: number;
  timeRemaining?: string;
  rating?: number;
  students?: number;
  duration?: string;
  image?: string;
  category?: string;
  type: 'continuing' | 'recommended' | 'learning_path';
}

export const continuingCourses: Course[] = [
  {
    id: '1',
    title: 'JavaScript Moderne',
    chapter: 'Chapitre 4 : Fonctions avancées',
    progress: 65,
    timeRemaining: '8h 45m restantes',
    type: 'continuing',
    category: 'Développement',
  },
  {
    id: '2',
    title: 'React Native Avancé',
    chapter: 'Chapitre 2 : Navigation',
    progress: 40,
    timeRemaining: '12h 20m restantes',
    type: 'continuing',
    category: 'Développement',
  },
];

export const recommendedCourses: Course[] = [
  {
    id: '3',
    title: 'UI/UX Design',
    chapter: 'De débutant à expert',
    rating: 4.8,
    students: 2450,
    duration: '12h 30m',
    type: 'recommended',
    category: 'Design',
  },
  {
    id: '4',
    title: 'Python pour tous',
    chapter: 'Maîtrisez Python pas à pas',
    rating: 4.9,
    students: 3125,
    duration: '15h 20m',
    type: 'recommended',
    category: 'Développement',
  },
  {
    id: '5',
    title: 'Data Science',
    chapter: 'Analysez et prédisez',
    rating: 4.7,
    students: 1890,
    duration: '18h 40m',
    type: 'recommended',
    category: 'Data Science',
  },
];

export const learningPaths: Course[] = [
  {
    id: '6',
    title: 'Devenez Développeur Web',
    chapter: 'Un parcours complet pour lancer votre carrière dans le développement.',
    students: 2300,
    duration: '12/16 cours',
    type: 'learning_path',
    category: 'Développement',
  },
];

export const categories = [
  { id: '1', name: 'Développement', icon: '💻' },
  { id: '2', name: 'Design', icon: '🎨' },
  { id: '3', name: 'Marketing', icon: '📊' },
  { id: '4', name: 'Business', icon: '💼' },
  { id: '5', name: 'Data Science', icon: '📈' },
];