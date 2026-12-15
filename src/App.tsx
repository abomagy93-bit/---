import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Facebook, 
  Mail, 
  Play, 
  Pause, 
  ArrowUpRight,
  Radio,
  Book as BookIcon,
  Menu,
  X,
  MapPin,
  Library,
  ChevronLeft,
  ChevronRight,
  Youtube,
  ZoomIn,
  Tag,
  Calendar,
  Compass,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue } from 'motion/react';

// --- Constants & Types ---

type Language = 'ar' | 'en';

interface Book {
  id: string;
  title: Record<Language, string>;
  image: string;
  year: string;
  tag: string;
  alt: Record<Language, string>;
  zenodo: string;
  width: number;
  height: number;
}

interface ImagePreview {
  url: string;
  title: string;
  year?: string;
  tag?: string;
  alt: string;
  zenodo?: string;
  width?: number;
  height?: number;
}

const BOOKS: Book[] = [
  {
    id: 'mathal-1',
    title: { ar: 'مثل نوره ١', en: "Parable of God's Light 1" },
    image: '/covers/ar-mn1.jpg',
    width: 800,
    height: 1066,
    zenodo: 'https://doi.org/10.5281/zenodo.24572872',
    year: '2022',
    tag: '#مثل_نوره #العلم_والإيمان',
    alt: {
      ar: 'غلاف كتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Book cover of 'Parable of God's Light 1' by Kareem Ashmawy"
    }
  },
  {
    id: 'mathal-2',
    title: { ar: 'مثل نوره ٢', en: "Parable of God's Light 2" },
    image: '/covers/ar-mn2.jpg',
    width: 800,
    height: 1116,
    zenodo: 'https://doi.org/10.5281/zenodo.24572928',
    year: '2023',
    tag: '#مثل_نوره_2 #أبحاث_قرآنية',
    alt: {
      ar: 'غلاف كتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Book cover of 'Parable of God's Light 2' by Kareem Ashmawy"
    }
  },
  {
    id: 'mohammadim',
    title: { ar: 'محمديم', en: 'Mohammadim' },
    image: '/covers/ar-muhammadim.jpg',
    width: 800,
    height: 1179,
    zenodo: 'https://doi.org/10.5281/zenodo.24572946',
    year: '2024',
    tag: '#محمديم #السيرة_والنبوة',
    alt: {
      ar: 'غلاف كتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Book cover of 'Mohammadim' by Kareem Ashmawy"
    }
  },
  {
    id: 'asrar-almihrab',
    title: { ar: 'أسرار المحراب', en: 'Secrets of Al-Mihrab' },
    image: '/covers/ar-asrar.jpg',
    width: 800,
    height: 1066,
    zenodo: 'https://doi.org/10.5281/zenodo.24572962',
    year: '2025',
    tag: '#أسرار_المحراب #روحانيات',
    alt: {
      ar: 'غلاف كتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Book cover of 'Secrets of Al-Mihrab' by Kareem Ashmawy"
    }
  },
  {
    id: 'qissat-tarawm-almasihiyya',
    title: { ar: 'قصة تروم المسيحية', en: 'The Christianization of Rome' },
    image: '/covers/ar-trom.jpg',
    width: 434,
    height: 800,
    zenodo: 'https://doi.org/10.5281/zenodo.24572997',
    year: '2025',
    tag: '#قصة_تروم_المسيحية #تاريخ_الأديان',
    alt: {
      ar: 'غلاف كتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Book cover of 'The Christianization of Rome' by Kareem Ashmawy"
    }
  }
];

const BOOKS_EN: Book[] = [
  {
    id: 'mathal-1-en',
    title: { ar: "Parable of the God's Light", en: "Parable of the God's Light" },
    image: '/covers/en-mn1.jpg',
    width: 800,
    height: 1130,
    year: '2022',
    tag: '#EnglishEdition',
    alt: {
      ar: 'الغلاف الإنجليزي لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "English book cover of 'Parable of God's Light 1' by Kareem Ashmawy"
    },
    zenodo: 'https://doi.org/10.5281/zenodo.24572656'
  },
  {
    id: 'mathal-2-en',
    title: { ar: "Parable of the God's Light 2", en: "Parable of the God's Light 2" },
    image: '/covers/en-mn2.jpg',
    width: 800,
    height: 1131,
    year: '2023',
    tag: '#EnglishEdition',
    alt: {
      ar: 'الغلاف الإنجليزي لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "English book cover of 'Parable of God's Light 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-en-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-en',
    title: { ar: 'Muhammadim', en: 'Muhammadim' },
    image: '/covers/en-muhammadim.jpg',
    width: 800,
    height: 1131,
    year: '2024',
    tag: '#EnglishEdition',
    alt: {
      ar: 'الغلاف الإنجليزي لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "English book cover of 'Mohammadim' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-en-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-en',
    title: { ar: 'Secrets of the Prayer Niche', en: 'Secrets of the Prayer Niche' },
    image: '/covers/en-asrar.jpg',
    width: 800,
    height: 1131,
    year: '2025',
    tag: '#EnglishEdition',
    alt: {
      ar: 'الغلاف الإنجليزي لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "English book cover of 'Secrets of Al-Mihrab' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-en-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-en',
    title: { ar: 'The Story of the Romanization of Christianity', en: 'The Story of the Romanization of Christianity' },
    image: '/covers/en-trom.jpg',
    width: 800,
    height: 1131,
    year: '2025',
    tag: '#EnglishEdition',
    alt: {
      ar: 'الغلاف الإنجليزي لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "English book cover of 'The Christianization of Rome' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-en-v0.pdf?download=1'
  }
];

const BOOKS_TR: Book[] = [
  {
    id: 'mathal-1-tr',
    title: { ar: 'Onun Nûrunun Meseli 1', en: 'Onun Nûrunun Meseli 1' },
    image: '/covers/tr-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#TurkishEdition',
    alt: {
      ar: 'الغلاف التركي لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Turkish book cover of 'Onun Nûrunun Meseli 1' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-tr-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-tr',
    title: { ar: 'Onun Nûrunun Meseli 2', en: 'Onun Nûrunun Meseli 2' },
    image: '/covers/tr-mn2.jpg',
    width: 800,
    height: 1133,
    year: '2023',
    tag: '#TurkishEdition',
    alt: {
      ar: 'الغلاف التركي لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Turkish book cover of 'Onun Nûrunun Meseli 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-tr-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-tr',
    title: { ar: 'Muhammadim Kitabı', en: 'Muhammadim Kitabı' },
    image: '/covers/tr-muhammadim.jpg',
    width: 800,
    height: 1036,
    year: '2024',
    tag: '#TurkishEdition',
    alt: {
      ar: 'الغلاف التركي لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Turkish book cover of 'Muhammadim Kitabı' by Kareem Ashmawy"
    },
    zenodo: 'https://doi.org/10.5281/zenodo.24948371'
  },
  {
    id: 'asrar-almihrab-tr',
    title: { ar: "Esrâru'l-Mihrâb Kitabı", en: "Esrâru'l-Mihrâb Kitabı" },
    image: '/covers/tr-asrar.jpg',
    width: 800,
    height: 1133,
    year: '2025',
    tag: '#TurkishEdition',
    alt: {
      ar: 'الغلاف التركي لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Turkish book cover of 'Esrâru'l-Mihrâb Kitabı' by Kareem Ashmawy"
    },
    zenodo: 'https://doi.org/10.5281/zenodo.24636557'
  },
  {
    id: 'qissat-tarawm-tr',
    title: { ar: 'Trom Hristiyanlığının Hikâyesi', en: 'Trom Hristiyanlığının Hikâyesi' },
    image: '/covers/tr-trom.jpg',
    width: 800,
    height: 1133,
    year: '2025',
    tag: '#TurkishEdition',
    alt: {
      ar: 'الغلاف التركي لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Turkish book cover of 'Trom Hristiyanlığının Hikâyesi' by Kareem Ashmawy"
    },
    zenodo: 'https://doi.org/10.5281/zenodo.24948482'
  }
];

const BOOKS_ES: Book[] = [
  {
    id: 'mathal-1-es',
    title: { ar: 'La parábola de su luz. Parte 1', en: 'La parábola de su luz. Parte 1' },
    image: '/covers/es-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#SpanishEdition',
    alt: {
      ar: 'الغلاف الإسباني لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Spanish book cover of 'La parábola de su luz 1' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-es-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-es',
    title: { ar: 'La parábola de su luz. Parte 2', en: 'La parábola de su luz. Parte 2' },
    image: '/covers/es-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#SpanishEdition',
    alt: {
      ar: 'الغلاف الإسباني لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Spanish book cover of 'La parábola de su luz 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-es-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-es',
    title: { ar: 'Muhammadim', en: 'Muhammadim' },
    image: '/covers/es-muhammadim.jpg',
    width: 800,
    height: 1036,
    year: '2024',
    tag: '#SpanishEdition',
    alt: {
      ar: 'الغلاف الإسباني لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Spanish book cover of 'Muhammadim' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-es-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-es',
    title: { ar: 'Asrar al-Mihrab', en: 'Asrar al-Mihrab' },
    image: '/covers/es-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#SpanishEdition',
    alt: {
      ar: 'الغلاف الإسباني لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Spanish book cover of 'Asrar al-Mihrab' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-es-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-es',
    title: { ar: 'Trom del cristianismo', en: 'Trom del cristianismo' },
    image: '/covers/es-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#SpanishEdition',
    alt: {
      ar: 'الغلاف الإسباني لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Spanish book cover of 'Trom del cristianismo' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-es-v0.pdf?download=1'
  }
];

const BOOKS_DE: Book[] = [
  {
    id: 'mathal-1-de',
    title: { ar: 'Das Gleichnis seines Lichts 1', en: 'Das Gleichnis seines Lichts 1' },
    image: '/covers/de-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#GermanEdition',
    alt: {
      ar: 'الغلاف الألماني لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "German book cover of 'Das Gleichnis seines Lichts 1' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-de-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-de',
    title: { ar: 'Das Gleichnis seines Lichts 2', en: 'Das Gleichnis seines Lichts 2' },
    image: '/covers/de-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#GermanEdition',
    alt: {
      ar: 'الغلاف الألماني لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "German book cover of 'Das Gleichnis seines Lichts 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-de-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-de',
    title: { ar: 'Muhammadim', en: 'Muhammadim' },
    image: '/covers/de-muhammadim.jpg',
    width: 800,
    height: 1036,
    year: '2024',
    tag: '#GermanEdition',
    alt: {
      ar: 'الغلاف الألماني لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "German book cover of 'Muhammadim' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-de-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-de',
    title: { ar: 'Die Geheimnisse der Gebetsnische', en: 'Die Geheimnisse der Gebetsnische' },
    image: '/covers/de-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#GermanEdition',
    alt: {
      ar: 'الغلاف الألماني لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "German book cover of 'Die Geheimnisse der Gebetsnische' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-de-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-de',
    title: { ar: 'Die Geschichte von Trom, dem Christentum', en: 'Die Geschichte von Trom, dem Christentum' },
    image: '/covers/de-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#GermanEdition',
    alt: {
      ar: 'الغلاف الألماني لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "German book cover of 'Die Geschichte von Trom, dem Christentum' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-de-v0.pdf?download=1'
  }
];

const BOOKS_FR: Book[] = [
  {
    id: 'mathal-1-fr',
    title: { ar: 'La parabole de Sa lumière', en: 'La parabole de Sa lumière' },
    image: '/covers/fr-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#FrenchEdition',
    alt: {
      ar: 'الغلاف الفرنسي لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "French book cover of 'La parabole de Sa lumière' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-fr-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-fr',
    title: { ar: 'La parabole de Sa lumière 2', en: 'La parabole de Sa lumière 2' },
    image: '/covers/fr-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#FrenchEdition',
    alt: {
      ar: 'الغلاف الفرنسي لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "French book cover of 'La parabole de Sa lumière 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-fr-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-fr',
    title: { ar: 'Muhammadim', en: 'Muhammadim' },
    image: '/covers/fr-muhammadim.jpg',
    width: 800,
    height: 1036,
    year: '2024',
    tag: '#FrenchEdition',
    alt: {
      ar: 'الغلاف الفرنسي لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "French book cover of 'Muhammadim' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-fr-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-fr',
    title: { ar: 'Les secrets du mihrab', en: 'Les secrets du mihrab' },
    image: '/covers/fr-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#FrenchEdition',
    alt: {
      ar: 'الغلاف الفرنسي لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "French book cover of 'Les secrets du mihrab' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-fr-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-fr',
    title: { ar: "L'histoire de Trom, le christianisme", en: "L'histoire de Trom, le christianisme" },
    image: '/covers/fr-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#FrenchEdition',
    alt: {
      ar: 'الغلاف الفرنسي لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "French book cover of 'L\'histoire de Trom, le christianisme' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-fr-v0.pdf?download=1'
  }
];

const BOOKS_EL: Book[] = [
  {
    id: 'mathal-1-el',
    title: { ar: 'Παραβολή του Φωτός Του', en: 'Παραβολή του Φωτός Του' },
    image: '/covers/el-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#GreekEdition',
    alt: {
      ar: 'الغلاف اليوناني لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Greek book cover of 'Παραβολή του Φωτός Του' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-el-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-el',
    title: { ar: 'Παραβολή του Φωτός Του 2', en: 'Παραβολή του Φωτός Του 2' },
    image: '/covers/el-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#GreekEdition',
    alt: {
      ar: 'الغلاف اليوناني لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Greek book cover of 'Παραβολή του Φωτός Του 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-el-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-el',
    title: { ar: 'Μουχαμαντίμ', en: 'Μουχαμαντίμ' },
    image: '/covers/el-muhammadim.jpg',
    width: 800,
    height: 1036,
    year: '2024',
    tag: '#GreekEdition',
    alt: {
      ar: 'الغلاف اليوناني لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Greek book cover of 'Μουχαμαντίμ' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-el-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-el',
    title: { ar: 'Τα Μυστικά του Μιχράμπ', en: 'Τα Μυστικά του Μιχράμπ' },
    image: '/covers/el-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#GreekEdition',
    alt: {
      ar: 'الغلاف اليوناني لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Greek book cover of 'Τα Μυστικά του Μιχράμπ' by Kareem Ashmawy"
    },
    zenodo: 'https://doi.org/10.5281/zenodo.24869059'
  },
  {
    id: 'qissat-tarawm-el',
    title: { ar: 'Η ιστορία του Τρομ, του Χριστιανισμού', en: 'Η ιστορία του Τρομ, του Χριστιανισμού' },
    image: '/covers/el-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#GreekEdition',
    alt: {
      ar: 'الغلاف اليوناني لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Greek book cover of 'Η ιστορία του Τρομ, του Χριστιανισμού' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-el-v0.pdf?download=1'
  }
];

const BOOKS_JA: Book[] = [
  {
    id: 'mathal-1-ja',
    title: { ar: '彼の光の譬え 1', en: '彼の光の譬え 1' },
    image: '/covers/ja-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#JapaneseEdition',
    alt: {
      ar: 'الغلاف الياباني لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Japanese book cover of '彼の光の譬え 1' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-ja-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-ja',
    title: { ar: '彼の光の譬え 2', en: '彼の光の譬え 2' },
    image: '/covers/ja-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#JapaneseEdition',
    alt: {
      ar: 'الغلاف الياباني لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Japanese book cover of '彼の光の譬え 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-ja-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-ja',
    title: { ar: 'ムハンマディーム', en: 'ムハンマディーム' },
    image: '/covers/ja-muhammadim.jpg',
    width: 800,
    height: 1036,
    year: '2024',
    tag: '#JapaneseEdition',
    alt: {
      ar: 'الغلاف الياباني لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Japanese book cover of 'ムハンマディーム' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-ja-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-ja',
    title: { ar: 'ミフラーブの秘密', en: 'ミフラーブの秘密' },
    image: '/covers/ja-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#JapaneseEdition',
    alt: {
      ar: 'الغلاف الياباني لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Japanese book cover of 'ミフラーブの秘密' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-ja-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-ja',
    title: { ar: 'トロム、キリスト教の物語', en: 'トロム、キリスト教の物語' },
    image: '/covers/ja-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#JapaneseEdition',
    alt: {
      ar: 'الغلاف الياباني لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Japanese book cover of 'トロム、キリスト教の物語' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-ja-v0.pdf?download=1'
  }
];

const BOOKS_HI: Book[] = [
  {
    id: 'mathal-1-hi',
    title: { ar: 'मथल नूरा', en: 'मथल नूरा' },
    image: '/covers/hi-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#HindiEdition',
    alt: {
      ar: 'الغلاف الهندي لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Hindi book cover of 'मथल नूरा' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-hi-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-hi',
    title: { ar: 'मथल नूरा 2', en: 'मथल नूरा 2' },
    image: '/covers/hi-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#HindiEdition',
    alt: {
      ar: 'الغلاف الهندي لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Hindi book cover of 'मथल नूरा 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-hi-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-hi',
    title: { ar: 'मुहम्मदीम', en: 'मुहम्मदीम' },
    image: '/covers/hi-muhammadim.jpg',
    width: 800,
    height: 1132,
    year: '2024',
    tag: '#HindiEdition',
    alt: {
      ar: 'الغلاف الهندي لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Hindi book cover of 'मुहम्मदीम' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-hi-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-hi',
    title: { ar: 'मेहराब के असरार', en: 'मेहराब के असरार' },
    image: '/covers/hi-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#HindiEdition',
    alt: {
      ar: 'الغلاف الهندي لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Hindi book cover of 'मेहराब के असरार' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-hi-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-hi',
    title: { ar: 'त्रोम की कहानी, ईसाइयत', en: 'त्रोम की कहानी, ईसाइयत' },
    image: '/covers/hi-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#HindiEdition',
    alt: {
      ar: 'الغلاف الهندي لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Hindi book cover of 'त्रोम की कहानी, ईसाइयत' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-hi-v0.pdf?download=1'
  }
];

const BOOKS_UR: Book[] = [
  {
    id: 'mathal-1-ur',
    title: { ar: 'اس کے نور کی مثال 1', en: 'اس کے نور کی مثال 1' },
    image: '/covers/ur-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#UrduEdition',
    alt: {
      ar: 'الغلاف الأردو لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Urdu book cover of 'اس کے نور کی مثال 1' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-ur-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-ur',
    title: { ar: 'اس کے نور کی مثال 2', en: 'اس کے نور کی مثال 2' },
    image: '/covers/ur-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#UrduEdition',
    alt: {
      ar: 'الغلاف الأردو لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Urdu book cover of 'اس کے نور کی مثال 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-ur-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-ur',
    title: { ar: 'محمدیم', en: 'محمدیم' },
    image: '/covers/ur-muhammadim.jpg',
    width: 800,
    height: 1132,
    year: '2024',
    tag: '#UrduEdition',
    alt: {
      ar: 'الغلاف الأردو لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Urdu book cover of 'محمدیم' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-ur-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-ur',
    title: { ar: 'اسرارِ محراب', en: 'اسرارِ محراب' },
    image: '/covers/ur-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#UrduEdition',
    alt: {
      ar: 'الغلاف الأردو لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Urdu book cover of 'اسرارِ محراب' by Kareem Ashmawy"
    },
    zenodo: 'https://doi.org/10.5281/zenodo.24907778'
  },
  {
    id: 'qissat-tarawm-ur',
    title: { ar: 'ترُوم کی کہانی، عیسائیت', en: 'ترُوم کی کہانی، عیسائیت' },
    image: '/covers/ur-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#UrduEdition',
    alt: {
      ar: 'الغلاف الأردي لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Urdu book cover of 'ترُوم کی کہانی، عیسائیت' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-ur-v0.pdf?download=1'
  }
];

const BOOKS_ZH: Book[] = [
  {
    id: 'mathal-1-zh',
    title: { ar: '如同努拉', en: '如同努拉' },
    image: '/covers/zh-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#ChineseEdition',
    alt: {
      ar: 'الغلاف الصيني لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Chinese book cover of '如同努拉' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-zh-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-zh',
    title: { ar: '如同努拉 2', en: '如同努拉 2' },
    image: '/covers/zh-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#ChineseEdition',
    alt: {
      ar: 'الغلاف الصيني لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Chinese book cover of '如同努拉 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-zh-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-zh',
    title: { ar: '穆罕默迪姆', en: '穆罕默迪姆' },
    image: '/covers/zh-muhammadim.jpg',
    width: 800,
    height: 1132,
    year: '2024',
    tag: '#ChineseEdition',
    alt: {
      ar: 'الغلاف الصيني لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Chinese book cover of '穆罕默迪姆' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-zh-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-zh',
    title: { ar: '米哈拉布的奥秘', en: '米哈拉布的奥秘' },
    image: '/covers/zh-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#ChineseEdition',
    alt: {
      ar: 'الغلاف الصيني لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Chinese book cover of '米哈拉布的奥秘' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-zh-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-zh',
    title: { ar: '特罗姆的基督教故事', en: '特罗姆的基督教故事' },
    image: '/covers/zh-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#ChineseEdition',
    alt: {
      ar: 'الغلاف الصيني لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Chinese book cover of '特罗姆的基督教故事' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-zh-v0.pdf?download=1'
  }
];

const BOOKS_FA: Book[] = [
  {
    id: 'mathal-1-fa',
    title: { ar: 'مثل نور او (جلد ۱)', en: 'مثل نور او (جلد ۱)' },
    image: '/covers/fa-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#PersianEdition',
    alt: {
      ar: 'الغلاف الفارسي لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Persian book cover of 'مثل نور او (جلد ۱)' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-fa-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-fa',
    title: { ar: 'مثل نور او (جلد ۲)', en: 'مثل نور او (جلد ۲)' },
    image: '/covers/fa-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#PersianEdition',
    alt: {
      ar: 'الغلاف الفارسي لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Persian book cover of 'مثل نور او (جلد ۲)' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-fa-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-fa',
    title: { ar: 'کتاب محمدیم', en: 'کتاب محمدیم' },
    image: '/covers/fa-muhammadim.jpg',
    width: 800,
    height: 1132,
    year: '2024',
    tag: '#PersianEdition',
    alt: {
      ar: 'الغلاف الفارسي لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Persian book cover of 'کتاب محمدیم' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-fa-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-fa',
    title: { ar: 'اسرار محراب', en: 'اسرار محراب' },
    image: '/covers/fa-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#PersianEdition',
    alt: {
      ar: 'الغلاف الفارسي لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Persian book cover of 'اسرار محراب' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-fa-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-fa',
    title: { ar: 'داستان ترُم مسیحی', en: 'داستان ترُم مسیحی' },
    image: '/covers/fa-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#PersianEdition',
    alt: {
      ar: 'الغلاف الفارسي لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Persian book cover of 'داستان ترُم مسیحی' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-fa-v0.pdf?download=1'
  }
];

const BOOKS_RU: Book[] = [
  {
    id: 'mathal-1-ru',
    title: { ar: 'Подобие Его света. Часть 1', en: 'Подобие Его света. Часть 1' },
    image: '/covers/ru-mn1.jpg',
    width: 800,
    height: 1132,
    year: '2022',
    tag: '#RussianEdition',
    alt: {
      ar: 'الغلاف الروسي لكتاب مثل نوره ١ - تأليف المفكر والباحث كريم عشماوي',
      en: "Russian book cover of 'Подобие Его света. Часть 1' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259044/files/MN1-ru-v0.pdf?download=1'
  },
  {
    id: 'mathal-2-ru',
    title: { ar: 'Подобие Его света. Часть 2', en: 'Подобие Его света. Часть 2' },
    image: '/covers/ru-mn2.jpg',
    width: 800,
    height: 1132,
    year: '2023',
    tag: '#RussianEdition',
    alt: {
      ar: 'الغلاف الروسي لكتاب مثل نوره ٢ - تأليف المفكر والباحث كريم عشماوي',
      en: "Russian book cover of 'Подобие Его света. Часть 2' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259065/files/MN2-ru-v0.pdf?download=1'
  },
  {
    id: 'mohammadim-ru',
    title: { ar: 'Мухаммадим', en: 'Мухаммадим' },
    image: '/covers/ru-muhammadim.jpg',
    width: 800,
    height: 1036,
    year: '2024',
    tag: '#RussianEdition',
    alt: {
      ar: 'الغلاف الروسي لكتاب محمديم - تأليف المفكر والباحث كريم عشماوي',
      en: "Russian book cover of 'Мухаммадим' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259103/files/MU-ru-v0.pdf?download=1'
  },
  {
    id: 'asrar-almihrab-ru',
    title: { ar: 'Тайны михраба', en: 'Тайны михраба' },
    image: '/covers/ru-asrar.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#RussianEdition',
    alt: {
      ar: 'الغلاف الروسي لكتاب أسرار المحراب - تأليف المفكر والباحث كريم عشماوي',
      en: "Russian book cover of 'Тайны михраба' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25258960/files/AS-ru-v0.pdf?download=1'
  },
  {
    id: 'qissat-tarawm-ru',
    title: { ar: 'История христианства Трома', en: 'История христианства Трома' },
    image: '/covers/ru-trom.jpg',
    width: 800,
    height: 1132,
    year: '2025',
    tag: '#RussianEdition',
    alt: {
      ar: 'الغلاف الروسي لكتاب قصة تروم المسيحية - تأليف المفكر والباحث كريم عشماوي',
      en: "Russian book cover of 'История христианства Трома' by Kareem Ashmawy"
    },
    zenodo: 'https://zenodo.org/records/25259131/files/TR-ru-v0.pdf?download=1'
  }
];

const MORE_PLATFORMS: { name: string; url: string; icon?: string }[] = [
  { name: 'المدونة Blog', url: 'https://karim-ashmawy.netlify.app' },
  { name: 'ORCID', url: 'https://orcid.org/0009-0001-8776-4091', icon: 'orcid' },
  { name: 'Google Scholar', url: 'https://scholar.google.com/citations?user=IUHs-d0AAAAJ', icon: 'scholar' },
  { name: 'Zenodo عربي', url: 'https://zenodo.org/communities/kareem-ashmawy', icon: 'zenodo' },
  { name: 'Zenodo English', url: 'https://zenodo.org/communities/kareem-ashmawy-en', icon: 'zenodo' },
  { name: 'Zenodo Türkçe', url: 'https://zenodo.org/communities/kareem-ashmawy-tr', icon: 'zenodo' },
  { name: 'Substack', url: 'https://kareemashmawy.substack.com', icon: 'substack' },
  { name: 'Gumroad', url: 'https://karimashmawy.gumroad.com', icon: 'gumroad' },
  { name: 'Ktobati كتوباتي', url: 'https://www.ktobati.com/author/%D9%83%D8%B1%D9%8A%D9%85-%D8%B9%D8%B4%D9%85%D8%A7%D9%88%D9%8A' },
  { name: 'eKtab إي كتاب', url: 'https://ektab.com/en/authors/kareem-ashmawy-%D9%83%D8%B1%D9%8A%D9%85-%D8%B9%D8%B4%D9%85%D8%A7%D9%88%D9%8A' },
  { name: 'Noor Book نور بوك', url: 'https://www.noor-book.com/%D9%83%D8%AA%D8%A8-%D9%83%D8%B1%D9%8A%D9%85-%D8%B9%D8%B4%D9%85%D8%A7%D9%88%D9%89-pdf' },
  { name: 'Foula فولة', url: 'https://foulabook.com/ar/author/%D9%83%D8%AA%D8%A8-%D9%83%D8%B1%D9%8A%D9%85-%D8%B9%D8%B4%D9%85%D8%A7%D9%88%D9%8A-pdf' },
  { name: 'Goodreads', url: 'https://www.goodreads.com/user/show/193984213', icon: 'goodreads' },
  { name: 'Tumblr', url: 'https://www.tumblr.com/karimashmawy', icon: 'tumblr' },
  { name: 'Medium', url: 'https://medium.com/@kareemashmawy', icon: 'medium' },
  { name: 'Scribd', url: 'https://www.scribd.com/user/902001852/Karim-Ashmawy', icon: 'scribd' },
  { name: 'Archive.org', url: 'https://archive.org/details/@kareemashmawy', icon: 'internetarchive' },
  { name: 'Anti-christ.netlify.app', url: 'https://anti-christ.netlify.app' },
];

const TRANSLATIONS = {
  ar: {
    name: 'كريم عشماوي',
    role: 'مؤلف ومفكر وباحث • خمسة كتب بثلاث عشرة لغة • مصري الجنسية • مقيم في المدينة المنورة',
    nationality: 'مصري الجنسية',
    birth: 'مواليد 11 يوليو 1993 • نبروه - المنصورة',
    residence: 'مقيم في المدينة المنورة',
    summary: 'مؤلف ومفكر وباحث مصري الجنسية، من مواليد 11 يوليو 1993 بمدينة نبروه في محافظة المنصورة، ومقيم في المدينة المنورة. مؤلف خمسة كتب بثلاث عشرة لغة، موثقة برقم إيداع دولي (DOI) على منصة Zenodo، وملفه الأكاديمي معتمد في ORCID. خواطر وتأملات عصرية للقرآن والسنة النبوية، العلم والإيمان.',
    books: 'المكتبة',
    blog: 'المدونة',
    radio: 'إذاعة القرآن',
    radioLive: 'بث مباشر من القاهرة',
    platforms: 'المنصات الرقمية',
    contact: 'تواصل',
    scribd: 'سكريبد',
    ktobati: 'كتوباتي',
    noorBook: 'نور بوك',
    foulabook: 'فولة بوك',
    footer: 'جميع الحقوق محفوظة © ٢٠٢٦ كريم عشماوي',
    langToggle: 'English',
    visitBlog: 'تصفح المدونة',
    quranFm: 'إذاعة أهل القرآن',
    quranKareem: 'منصة القرآن الكريم',
    explore: 'استكشف المزيد',
    scrollDown: 'مرر للأسفل',
    playlist: 'محاضرات مرئية',
    close: 'إغلاق',
    enlargeHint: 'انقر لتكبير الصورة',
    author: 'المؤلف: كريم عشماوي',
    morePlatforms: 'المزيد من المنصات',
    libraryLangs: 'الكتب متوفرة بثلاث عشرة لغة',
    readZenodo: 'اقرأ الكتب مجانًا على Zenodo',
    arEditions: 'الإصدارات العربية',
    enEditions: 'الإصدارات الإنجليزية',
    trEditions: 'الإصدارات التركية',
    esEditions: 'الإصدارات الإسبانية',
    deEditions: 'الإصدارات الألمانية',
    frEditions: 'الإصدارات الفرنسية',
    elEditions: 'الإصدارات اليونانية',
    ruEditions: 'الإصدارات الروسية',
    jaEditions: 'الإصدارات اليابانية',
    hiEditions: 'الإصدارات الهندية',
    urEditions: 'الإصدارات الأردية',
    zhEditions: 'الإصدارات الصينية',
    faEditions: 'الإصدارات الفارسية',
    zenodoDoi: 'الأرشفة المعتمدة · Zenodo DOI',
    zenodoPdf: 'الأرشفة المعتمدة · Zenodo PDF',
    orcidProfile: 'الملف الأكاديمي المعتمد ORCID'
  },
  en: {
    name: 'Kareem Ashmawy',
    role: 'AUTHOR, THINKER & RESEARCHER • FIVE BOOKS IN TWELVE LANGUAGES • EGYPTIAN • RESIDING IN MEDINA',
    nationality: 'Egyptian Nationality',
    birth: 'Born July 11, 1993 • Nabaruh, Mansoura',
    residence: 'Residing in Medina, KSA',
    summary: 'Egyptian author, thinker and researcher, born July 11, 1993 in Nabaruh (Mansoura), residing in Medina. Author of five books in thirteen languages, archived with international DOIs on Zenodo, with a verified ORCID academic profile. Modern reflections on the Quran, Sunnah, science, and faith.',
    books: 'Library',
    blog: 'The Blog',
    radio: 'Quran Radio',
    radioLive: 'Live from Cairo',
    platforms: 'Digital Platforms',
    contact: 'Contact',
    scribd: 'Scribd',
    ktobati: 'Ktobati',
    noorBook: 'Noor Book',
    foulabook: 'Foulabook',
    footer: 'All Rights Reserved © 2026 Kareem Ashmawy',
    langToggle: 'العربية',
    visitBlog: 'Explore Blog',
    quranFm: 'Ahl Al-Quran FM',
    quranKareem: 'Al-Quran Platform',
    explore: 'Explore More',
    scrollDown: 'Scroll Down',
    playlist: 'Video Lectures',
    close: 'Close',
    enlargeHint: 'Click to enlarge image',
    author: 'Author: Kareem Ashmawy',
    morePlatforms: 'More Platforms',
    libraryLangs: 'Books available in thirteen languages',
    readZenodo: 'Read the books free on Zenodo',
    arEditions: 'Arabic Editions',
    enEditions: 'English Editions',
    trEditions: 'Turkish Editions',
    esEditions: 'Spanish Editions',
    deEditions: 'German Editions',
    frEditions: 'French Editions',
    elEditions: 'Greek Editions',
    ruEditions: 'Russian Editions',
    jaEditions: 'Japanese Editions',
    hiEditions: 'Hindi Editions',
    urEditions: 'Urdu Editions',
    zhEditions: 'Chinese Editions',
    faEditions: 'Persian Editions',
    zenodoDoi: 'Official archive · Zenodo DOI',
    zenodoPdf: 'Official archive · Zenodo PDF',
    orcidProfile: 'Verified Academic Profile (ORCID)'
  }
};

type BioLanguage = 'ar' | 'en' | 'tr' | 'es' | 'de' | 'fr' | 'el' | 'ru' | 'ja' | 'hi' | 'ur' | 'zh';

const BIO_TEXT: Record<BioLanguage, string> = {
  ar: 'مؤلف ومفكر وباحث مصري الجنسية، من مواليد 11 يوليو 1993 بمدينة نبروه في محافظة المنصورة، ومقيم في المدينة المنورة. مؤلف خمسة كتب بثلاث عشرة لغة، موثقة برقم إيداع دولي (DOI) على منصة Zenodo، وملفه الأكاديمي معتمد في ORCID. خواطر وتأملات عصرية للقرآن والسنة النبوية، العلم والإيمان.',
  en: 'Egyptian author, thinker and researcher, born July 11, 1993 in Nabaruh (Mansoura), residing in Medina. Author of five books in thirteen languages, archived with international DOIs on Zenodo, with a verified ORCID academic profile. Modern reflections on the Quran, Sunnah, science, and faith.',
  tr: 'Mısırlı yazar, düşünür ve araştırmacı; 11 Temmuz 1993\'te Nabaruh\'ta (Mansura) doğdu, Medine\'de yaşıyor. On iki dilde beş kitabın yazarı; eserleri Zenodo platformunda uluslararası DOI numaralarıyla belgelenmiş olup akademik profili ORCID\'de doğrulanmıştır. Kur\'an, Sünnet, bilim ve iman üzerine çağdaş düşünce ve tefekkürler.',
  es: 'Autor, pensador e investigador egipcio, nacido el 11 de julio de 1993 en Nabaruh (Mansura), residente en Medina. Autor de cinco libros en doce idiomas, documentados con DOI internacionales en la plataforma Zenodo, con perfil académico verificado en ORCID. Reflexiones y contemplaciones contemporáneas sobre el Corán, la Sunna, la ciencia y la fe.',
  de: 'Ägyptischer Autor, Denker und Forscher, geboren am 11. Juli 1993 in Nabaruh (Mansura), lebt in Medina. Autor von fünf Büchern in zwölf Sprachen, dokumentiert mit internationalen DOI-Nummern auf der Plattform Zenodo, mit verifiziertem akademischem Profil auf ORCID. Zeitgenössische Betrachtungen und Reflexionen über Koran, Sunna, Wissenschaft und Glauben.',
  fr: 'Auteur, penseur et chercheur égyptien, né le 11 juillet 1993 à Nabaruh (Mansoura), résidant à Médine. Auteur de cinq livres en douze langues, documentés par des DOI internationaux sur la plateforme Zenodo, avec un profil académique vérifié sur ORCID. Réflexions et méditations contemporaines sur le Coran, la Sunna, la science et la foi.',
  el: 'Αιγύπτιος συγγραφέας, στοχαστής και ερευνητής, γεννημένος στις 11 Ιουλίου 1993 στη Ναμπαρούχ (Μανσούρα), διαμένει στη Μεδίνα. Συγγραφέας πέντε βιβλίων σε δώδεκα γλώσσες, τεκμηριωμένων με διεθνείς αριθμούς DOI στην πλατφόρμα Zenodo, με πιστοποιημένο ακαδημαϊκό προφίλ στο ORCID. Σύγχρονοι στοχασμοί και περισυλλογές για το Κοράνι, τη Σούνα, την επιστήμη και την πίστη.',
  ru: 'Египетский писатель, мыслитель и исследователь, родился 11 июля 1993 года в городе Набарух (Мансура), проживает в Медине. Автор пяти книг на двенадцати языках, задокументированных международными DOI на платформе Zenodo, с подтверждённым академическим профилем ORCID. Современные размышления и созерцания о Коране, Сунне, науке и вере.',
  ja: 'エジプトの作家、思想家、研究者。1993年7月11日、ナバルーフ(マンスーラ)生まれ、メディナ在住。12言語で5冊の著書があり、Zenodoプラットフォームで国際DOIにより記録され、ORCIDの学術プロフィールが認証されている。クルアーンとスンナ、科学と信仰についての現代的な思索と瞑想。',
  hi: 'मिस्र के लेखक, विचारक और शोधकर्ता; जन्म 11 जुलाई 1993, नबरुह (मंसूरा), निवास मदीना। बारह भाषाओं में पांच पुस्तकों के लेखक, जो Zenodo मंच पर अंतरराष्ट्रीय DOI के साथ प्रलेखित हैं, तथा ORCID पर सत्यापित शैक्षणिक प्रोफ़ाइल रखते हैं। कुरान, सुन्नत, विज्ञान और आस्था पर समकालीन विचार और चिंतन।',
  ur: 'مصری مصنف، مفکر اور محقق؛ 11 جولائی 1993 کو نبروہ (منصورہ) میں پیدا ہوئے، مدینہ منورہ میں مقیم ہیں۔ بارہ زبانوں میں پانچ کتب کے مصنف، جو Zenodo پلیٹ فارم پر بین الاقوامی DOI کے ساتھ موثق ہیں، اور ORCID پر تصدیق شدہ تعلیمی پروفائل رکھتے ہیں۔ قرآن و سنت، علم و ایمان پر عصری تاملات و تدبرات۔',
  zh: '埃及作家、思想家与研究者，1993年7月11日出生于纳巴鲁赫（曼苏拉），现居麦地那。著有十二种语言的五部作品，并在Zenodo平台以国际DOI存档，ORCID学术档案已获认证。其内容为关于《古兰经》、圣训、科学与信仰的当代思考与参悟。'
};

const BIO_LANG_LABELS: { code: BioLanguage; label: string }[] = [
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'el', label: 'Ελληνικά' },
  { code: 'ru', label: 'Русский' },
  { code: 'ja', label: '日本語' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ur', label: 'اردو' },
  { code: 'zh', label: '中文' }
];

const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'ar';
  const pathname = window.location.pathname.toLowerCase();
  const searchParams = new URLSearchParams(window.location.search);
  if (pathname === '/en' || pathname.startsWith('/en/') || searchParams.get('lang') === 'en') {
    return 'en';
  }
  return 'ar';
};

export default function App() {
  const [visitors, setVisitors] = useState<number>(1000);
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [bioLang, setBioLang] = useState<BioLanguage>(getInitialLanguage() === 'en' ? 'en' : 'ar');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePreview, setActivePreview] = useState<ImagePreview | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const libraryScrollRef = useRef<HTMLDivElement | null>(null);

  const handleLanguageChange = (newLang: Language, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }
    if (newLang === lang) return;

    setLang(newLang);
    setBioLang(newLang === 'en' ? 'en' : 'ar');
    const targetUrl = newLang === 'en' ? '/en' : '/';
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({ lang: newLang }, '', targetUrl);
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetch('/.netlify/functions/visits', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => { if (!cancelled && d && typeof d.count === 'number') setVisitors(d.count); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLang(getInitialLanguage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  
  const { scrollY } = useScroll();
  const scaleX = useSpring(useTransform(scrollY, [0, 5000], [0, 1]), {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth) - 0.5);
    mouseY.set((clientY / innerHeight) - 0.5);
  };

  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);
  const heroTranslateX = useTransform(smoothMouseX, [-0.5, 0.5], ['-2%', '2%']);
  const heroTranslateY = useTransform(smoothMouseY, [-0.5, 0.5], ['-2%', '2%']);
  const glowTranslateX = useTransform(smoothMouseX, [-0.5, 0.5], ['-10%', '10%']);
  const glowTranslateY = useTransform(smoothMouseY, [-0.5, 0.5], ['-10%', '10%']);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    // Synchronize page title for search engines and browser tabs
    document.title = lang === 'ar' 
      ? 'كريم عشماوي - مؤلف ومفكر وباحث | الموقع الرسمي'
      : 'Kareem Ashmawy - Author, Thinker & Researcher | Official Website';

    // Synchronize meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t.summary);
    }

    // Synchronize canonical link
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', lang === 'en' ? 'https://kareem-ashmawy.netlify.app/en' : 'https://kareem-ashmawy.netlify.app/');
    }

    // Synchronize OpenGraph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', lang === 'ar' ? 'كريم عشماوي - مؤلف ومفكر وباحث' : 'Kareem Ashmawy - Author, Thinker & Researcher');

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.summary);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', lang === 'en' ? 'https://kareem-ashmawy.netlify.app/en' : 'https://kareem-ashmawy.netlify.app/');

    // Synchronize Twitter tags
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', lang === 'ar' ? 'كريم عشماوي - مؤلف ومفكر وباحث | Kareem Ashmawy' : 'Kareem Ashmawy - Author, Thinker & Researcher');

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', t.summary);
  }, [lang, isRtl, t]);

  // Handle ESC key for image modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePreview(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if ('mediaSession' in navigator && isPlaying) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: t.radio,
        artist: t.name,
        album: t.radioLive,
        artwork: [
          { src: '/covers/ar-trom.jpg', sizes: '434x800', type: 'image/jpeg' }
        ]
      });

      navigator.mediaSession.setActionHandler('play', () => {
        audioRef.current?.play();
        setIsPlaying(true);
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        audioRef.current?.pause();
        setIsPlaying(false);
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        audioRef.current?.pause();
        setIsPlaying(false);
      });
    }
  }, [isPlaying, t]);

  const toggleRadio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error("Radio play failed:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollLibrary = (direction: 'left' | 'right') => {
    if (libraryScrollRef.current) {
      const scrollAmount = isRtl ? (direction === 'left' ? 280 : -280) : (direction === 'left' ? -280 : 280);
      libraryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: t.radio, onClick: toggleRadio, icon: <Radio size={12} className={isPlaying ? "text-gold animate-pulse" : "text-gold"} /> },
    { label: t.books, href: '#library' },
    { label: t.playlist, href: '#lectures' },
    { label: t.platforms, href: '#platforms' },
    { label: t.contact, href: '#footer' }
  ];

  return (
    <div className="min-h-screen bg-matte-black text-white font-sans selection:bg-gold/40">
      
      {/* --- DIVINE GLOW BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-white/[0.02] blur-[200px] rounded-full" />
      </div>

      {/* --- PROGRESS BAR --- */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 px-4 sm:px-8 lg:px-16 py-3 lg:py-4 flex justify-between items-center bg-black/80 backdrop-blur-md border-b border-white/10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] lg:text-xs font-black italic tracking-tighter cursor-pointer flex items-center gap-2 group"
        >
          <div className="w-5 h-5 rounded-full border border-gold flex items-center justify-center text-[7px] group-hover:bg-gold group-hover:text-black transition-all font-bold text-gold">KA</div>
          <span className="hidden sm:block uppercase tracking-[0.2em] text-[9px] font-black opacity-90 group-hover:opacity-100 transition-all">{t.name}</span>
        </motion.div>

        <div className="flex items-center gap-4 sm:gap-8">
          <div className="hidden lg:flex gap-10 items-center">
            {navItems.map((item) => (
              item.onClick ? (
                <button 
                  key={item.label}
                  onClick={item.onClick}
                  className="text-[10px] font-bold tracking-[0.25em] uppercase opacity-70 hover:opacity-100 hover:text-gold transition-all flex items-center gap-2 cursor-pointer"
                >
                  {item.icon}
                  {item.label}
                </button>
              ) : (
                <a 
                  key={item.label}
                  href={item.href}
                  className="text-[10px] font-bold tracking-[0.25em] uppercase opacity-70 hover:opacity-100 hover:text-gold transition-all flex items-center gap-2"
                >
                  {item.icon}
                  {item.label}
                </a>
              )
            ))}
          </div>
          
          <a 
            href={lang === 'ar' ? '/en' : '/'}
            onClick={(e) => handleLanguageChange(lang === 'ar' ? 'en' : 'ar', e)}
            className="nav-pill inline-block cursor-pointer"
            hrefLang={lang === 'ar' ? 'en' : 'ar'}
            title={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </a>
          
          {/* Top Separated Radio Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleRadio}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${isPlaying ? 'bg-gold border-gold text-black shadow-glow' : 'border-white/20 text-white/70 hover:border-gold hover:text-gold'}`}
            title={t.radio}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
          </motion.button>
          
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-2 text-white/80 hover:text-white"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-matte-black flex flex-col items-center justify-center gap-8 text-center p-6"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-zinc-900 border border-white/10 text-white"
            >
              <X size={26} />
            </button>
            {navItems.map((item) => (
              item.onClick ? (
                <button 
                  key={item.label}
                  onClick={() => { item.onClick!(); setIsMenuOpen(false); }}
                  className="text-3xl sm:text-4xl font-black italic tracking-tighter uppercase flex items-center gap-3 text-white/90 hover:text-gold transition-colors"
                >
                  {item.icon && React.cloneElement(item.icon as React.ReactElement, { size: 28 })}
                  {item.label}
                </button>
              ) : (
                <a 
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl sm:text-4xl font-black italic tracking-tighter uppercase flex items-center gap-3 text-white/90 hover:text-gold transition-colors"
                >
                  {item.icon && React.cloneElement(item.icon as React.ReactElement, { size: 28 })}
                  {item.label}
                </a>
              )
            ))}

            {/* Mobile Menu Language Switcher Link */}
            <a 
              href={lang === 'ar' ? '/en' : '/'}
              onClick={(e) => {
                handleLanguageChange(lang === 'ar' ? 'en' : 'ar', e);
                setIsMenuOpen(false);
              }}
              className="mt-6 px-6 py-2.5 rounded-full border border-gold/40 text-gold text-sm font-bold tracking-widest uppercase hover:bg-gold hover:text-black transition-all flex items-center gap-2 cursor-pointer"
              hrefLang={lang === 'ar' ? 'en' : 'ar'}
              title={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              <span>{lang === 'ar' ? 'English Version' : 'النسخة العربية'}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CLEAN IMAGE LIGHTBOX MODAL WITH FULL META & TAG --- */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePreview(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            {/* Close Button */}
            <button
              onClick={(e) => { e.stopPropagation(); setActivePreview(null); }}
              className="absolute top-6 right-6 p-3 rounded-full bg-zinc-900 border border-gold/40 hover:bg-gold hover:text-black transition-all text-white shadow-2xl z-20 cursor-pointer"
              title={t.close}
            >
              <X size={22} />
            </button>

            {/* Modal Natural Size Image Container */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center max-w-lg w-full max-h-[85vh] bg-zinc-950/95 border border-gold/30 rounded-2xl p-5 shadow-2xl overflow-hidden"
            >
              <div className="relative max-h-[60vh] flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/60 p-2">
                <img 
                  src={activePreview.url}
                  width={activePreview.width}
                  height={activePreview.height} 
                  alt={activePreview.alt} 
                  title={activePreview.title}
                  className="max-h-[55vh] max-w-full object-contain rounded-lg filter drop-shadow-[0_0_20px_rgba(197,160,89,0.2)]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-4 text-center w-full">
                <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
                  {activePreview.year && (
                    <span className="text-gold text-[10px] font-black tracking-widest uppercase bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
                      {activePreview.year}
                    </span>
                  )}
                  {activePreview.tag && (
                    <span className="text-white/70 text-[10px] font-mono tracking-wider bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {activePreview.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-lg md:text-xl font-black italic tracking-tighter text-white mb-1">
                  {activePreview.title}
                </h3>
                <p className="text-[11px] text-white/50">{t.author}</p>
                {activePreview.zenodo && (
                  <a
                    href={activePreview.zenodo}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold/10 border border-gold/40 text-gold text-[11px] font-black tracking-widest uppercase hover:bg-gold hover:text-black transition-all"
                  >
                    <BookOpen size={12} />
                    {t.readZenodo}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main onMouseMove={handleMouseMove}>
        {/* --- HERO SECTION (COMPACT SLEEK HERO BANNER) --- */}
        <section id="home" className="relative pt-20 pb-8 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14 flex flex-col justify-center items-center text-center px-4 sm:px-6 overflow-hidden border-b border-white/10">
          {/* Background Image with Parallax & Overlay */}
          <div className="absolute inset-0 z-0">
            <motion.div 
              style={{ 
                scale,
                x: heroTranslateX,
                y: heroTranslateY,
              }}
              className="w-full h-full"
            >
              <img 
                src="/img/hero-bg.jpg" 
                fetchPriority="high"
                alt="خلفية ضوئية تعبر عن العلم والإيمان - كريم عشماوي" 
                title="كريم عشماوي - مؤلف ومفكر وباحث"
                className="w-full h-full object-cover lg:object-top opacity-20 grayscale contrast-125"
                loading="eager"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              style={{
                x: glowTranslateX,
                y: glowTranslateY
              }}
              className="absolute inset-0 pointer-events-none"
            >
              <div className="absolute top-1/4 left-1/4 w-[40%] h-[40%] bg-gold/10 blur-[150px] rounded-full" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matte-black/60 to-matte-black" />
          </div>

          <div className="relative z-10 max-w-4xl w-full my-auto">
            <motion.div
              style={{
                x: useTransform(smoothMouseX, [-0.5, 0.5], ['-10px', '10px']),
                y: useTransform(smoothMouseY, [-0.5, 0.5], ['-10px', '10px']),
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6">
                <div className="absolute -inset-3 rounded-full bg-gold/15 blur-2xl" />
                <div className="absolute -inset-1.5 rounded-full border border-gold/30" />
                <img
                  src="/img/portrait.jpg"
                  width={720}
                  height={720}
                  alt="صورة المفكر والباحث كريم عشماوي"
                  title="كريم عشماوي - Kareem Ashmawy"
                  className="relative w-full h-full object-cover rounded-full border-2 border-gold/70 shadow-[0_0_45px_rgba(197,160,89,0.35)]"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="text-gold text-[10px] sm:text-xs font-black tracking-[0.35em] mb-2 uppercase drop-shadow-glow">
                {t.role}
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tighter uppercase mb-3 relative">
                <span className="relative z-10">{t.name}</span>
                <span className="absolute inset-0 text-white/5 blur-sm -translate-y-1 select-none pointer-events-none">{t.name}</span>
              </h1>
              
              <div className="w-16 h-[1px] bg-gold/40 mx-auto mb-4" />
              
              {/* Official Bio & Origin Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-5 text-[10px] sm:text-[11px] font-bold">
                <span className="px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/30 flex items-center gap-1.5 shadow-sm">
                  <Compass size={12} />
                  {t.nationality}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-white/80 border border-white/10 flex items-center gap-1.5 shadow-sm">
                  <Calendar size={12} />
                  {t.birth}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-white/80 border border-white/10 flex items-center gap-1.5 shadow-sm">
                  <MapPin size={12} />
                  {t.residence}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-4">
                {BIO_LANG_LABELS.map(({ code, label }) => (
                  <button
                    key={code}
                    onClick={() => setBioLang(code)}
                    className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold border transition-all duration-300 ${bioLang === code ? 'bg-gold text-black border-gold shadow-glow' : 'bg-white/5 text-white/70 border-white/15 hover:border-gold/50 hover:text-gold'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <p dir={(bioLang === 'ar' || bioLang === 'ur') ? 'rtl' : 'ltr'} className="max-w-2xl mx-auto text-xs sm:text-base lg:text-lg text-white/85 font-medium leading-relaxed italic no-uppercase mb-6 drop-shadow-xl px-2">
                {BIO_TEXT[bioLang]}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center items-center">

                <motion.button 
                  whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(197, 160, 89, 0.2)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={toggleRadio}
                  className={`relative flex items-center justify-center gap-2.5 px-6 py-3 rounded-full border transition-all duration-300 overflow-hidden min-w-[180px] ${isPlaying ? 'bg-gold text-black border-gold' : 'bg-transparent text-gold border-gold/30 hover:border-gold'}`}
                >
                  <div className="relative z-10 flex items-center gap-2">
                    {isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                    <span className="font-black tracking-widest text-xs uppercase">{t.radio}</span>
                  </div>
                  {isPlaying && (
                    <motion.div 
                      layoutId="radio-glow"
                      className="absolute inset-0 bg-white/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.1, 0.3, 0.1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    />
                  )}
                  <audio ref={audioRef} src="https://stream.radiojar.com/8s5u5tpdtwzuv" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- LIBRARY SECTION (NATURAL HORIZONTAL SHOWCASE WITH IMAGE TAGS & META) --- */}
        <section id="library" className="py-16 lg:py-24 bg-zinc-950/60 backdrop-blur-sm px-4 lg:px-12 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8 sm:mb-10">
              <div>
                <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">
                  {t.books}
                </h2>
                <div className="w-14 h-1 bg-gold glow-gold mt-2" />
                <p className="text-[11px] sm:text-xs text-white/50 mt-3 no-uppercase normal-case italic">
                  {t.libraryLangs} ·{' '}
                  <a href="https://zenodo.org/communities/kareem-ashmawy" target="_blank" rel="noreferrer" className="text-gold hover:underline">
                    {t.readZenodo}
                  </a>
                </p>
              </div>

              {/* Horizontal Scroll Arrows Navigation */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scrollLibrary('right')}
                  className="w-10 h-10 rounded-full border border-gold/30 bg-black/60 text-gold flex items-center justify-center hover:bg-gold hover:text-black transition-all shadow-glow cursor-pointer active:scale-95"
                  title="السابق"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  onClick={() => scrollLibrary('left')}
                  className="w-10 h-10 rounded-full border border-gold/30 bg-black/60 text-gold flex items-center justify-center hover:bg-gold hover:text-black transition-all shadow-glow cursor-pointer active:scale-95"
                  title="التالي"
                >
                  <ChevronLeft size={18} />
                </button>
              </div>
            </div>

            {/* Horizontal Books Scroll Container with Compact Cover Sizes & Image Tags */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.arEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div 
                ref={libraryScrollRef}
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* English Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.enEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_EN.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Turkish Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.trEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_TR.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Spanish Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.esEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_ES.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* German Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.deEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_DE.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* French Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.frEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_FR.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Greek Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.elEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_EL.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Russian Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.ruEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_RU.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Japanese Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.jaEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_JA.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Hindi Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.hiEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_HI.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Urdu Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.urEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_UR.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Chinese Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.zhEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_ZH.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
{/* Persian Editions Row */}
            <div className="flex items-center gap-4 mt-6 mb-4">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">{t.faEditions}</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>
            <div className="relative">
              <div
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 pt-1 px-1 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {BOOKS_FA.map((book, i) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="snap-center w-48 sm:w-56 flex-shrink-0 bg-stone-900/80 border border-white/10 hover:border-gold/50 rounded-2xl p-3.5 transition-all duration-300 shadow-xl flex flex-col justify-between group cursor-pointer"
                    onClick={() => setActivePreview({
                      url: book.image,
                      title: book.title[lang],
                      year: book.year,
                      tag: book.tag,
                      alt: book.alt[lang],
                      zenodo: book.zenodo,
                      width: book.width,
                      height: book.height
                    })}
                  >
                    {/* Compact Natural Book Cover Image with Alt & Meta */}
                    <div className="relative w-full h-56 sm:h-64 bg-black/90 rounded-xl overflow-hidden border border-white/10 group-hover:border-gold/40 transition-colors p-2 flex items-center justify-center mb-2.5">
                      <img 
                        src={book.image}
                        width={book.width}
                        height={book.height} 
                        alt={book.alt[lang]} 
                        title={`${book.title[lang]} - تأليف كريم عشماوي`}
                        className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-gold border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                      </div>
                    </div>

                    {/* Book Title, Year, and Tag */}
                    <div className="flex flex-col gap-1 text-center">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-black text-gold tracking-widest uppercase">{book.year}</span>
                        <span className="text-[9px] text-white/40 flex items-center gap-1">
                          <Tag size={10} />
                          {book.id}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black italic tracking-tighter uppercase text-white group-hover:text-gold transition-colors leading-tight">
                        {book.title[lang]}
                      </h3>
                      <div className="text-[9px] text-gold/80 font-mono tracking-wider truncate mt-0.5">
                        {book.tag}
                      </div>
                      <a
                        href={book.zenodo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-flex items-center justify-center gap-1 text-[9px] font-black tracking-[0.15em] uppercase text-gold/80 hover:text-gold border border-gold/25 hover:border-gold/60 rounded-full px-3 py-1 transition-all"
                      >
                        <BookOpen size={10} />
                        {book.zenodo.includes('/files/') ? t.zenodoPdf : t.zenodoDoi}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- YOUTUBE PLAYLIST SECTION --- */}
        <section id="lectures" className="py-20 lg:py-32 bg-black px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
              <span className="text-gold text-[10px] sm:text-xs font-black tracking-[0.4em] uppercase mb-3 block">YouTube Channel / سلسلة المحاضرات</span>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black italic tracking-tighter uppercase mb-4 leading-none">
                {t.playlist}
              </h2>
              <div className="w-16 h-1 bg-gold glow-gold mx-auto mb-6" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white/50 max-w-lg mx-auto">
                {lang === 'ar' ? 'انقر على أيقونة القائمة في الزاوية العلوية من الفيديو لمشاهدة قائمة المحاضرات بالكامل' : 'Click the playlist icon in the top right corner of the video to view the full lecture list'}
              </p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video w-full rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group bg-matte-black"
            >
              <iframe 
                src="https://www.youtube.com/embed/videoseries?list=PLGUU_GZ29r2y0lhz9ZXxSUhl8DmCc6YL5&rel=0&modestbranding=1" 
                title="سلسلة محاضرات كريم عشماوي - يوتيوب" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                className="absolute inset-0 w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 pointer-events-none border border-gold/10 rounded-2xl sm:rounded-[2.5rem] z-10" />
            </motion.div>

            <div className="mt-12 flex flex-col items-center gap-6">
              <div className="flex flex-wrap justify-center gap-4">
                <motion.a
                  href="https://youtube.com/playlist?list=PLGUU_GZ29r2y0lhz9ZXxSUhl8DmCc6YL5"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(220, 38, 38, 0.1)" }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-3 px-8 py-4 rounded-full border border-red-600/30 bg-red-600/5 transition-all text-red-500 font-black tracking-[0.2em] uppercase text-xs"
                >
                  <Youtube size={18} />
                  <span>{lang === 'ar' ? 'فتح السلسلة في يوتيوب' : 'Open Full Playlist'}</span>
                </motion.a>
              </div>
            </div>
          </div>
        </section>

        {/* --- PLATFORMS BENTO --- */}
        <section id="platforms" className="py-20 lg:py-32 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <span className="text-gold text-[10px] sm:text-xs font-black tracking-[0.4em] uppercase mb-3 block">{t.platforms}</span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black italic tracking-tighter uppercase">Digital Hub</h2>
            </div>

            {/* More Platforms Chips */}
            <div className="mt-10">
              <div className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase mb-4 text-center">{t.morePlatforms}</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 max-w-4xl mx-auto">
                {MORE_PLATFORMS.map((pl) => (
                  <a
                    key={pl.name}
                    href={pl.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md hover:border-gold/50 hover:bg-gold/5 transition-all duration-300 hover:-translate-y-1"
                  >
                    <span className="w-11 h-11 rounded-xl bg-black/70 border border-white/10 flex items-center justify-center group-hover:border-gold/40 group-hover:shadow-[0_0_20px_rgba(197,160,89,0.25)] transition-all duration-300">
                      {pl.icon ? (
                        <img src={`/brands/${pl.icon}.svg`} alt="" aria-hidden="true" width={20} height={20} className="w-5 h-5" loading="lazy" />
                      ) : (
                        <Library size={18} className="text-gold" />
                      )}
                    </span>
                    <span className="text-[10px] font-black tracking-[0.12em] uppercase text-white/60 group-hover:text-gold transition-colors text-center leading-tight">{pl.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* YouTube Channel Card */}
            <div className="mt-10 max-w-4xl mx-auto">
              <motion.a
                href="https://youtube.com/playlist?list=PLGUU_GZ29r2y0lhz9ZXxSUhl8DmCc6YL5"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                className="p-8 rounded-3xl border border-gold/20 flex flex-col justify-between group bg-zinc-950/50 min-h-[180px] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Youtube size={32} className="text-gold" />
                <div>
                  <h4 className="text-2xl font-black italic tracking-tighter uppercase mb-2 text-white leading-tight group-hover:text-gold transition-colors">YouTube</h4>
                  <div className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">YouTube Channel / سلسلة المحاضرات</div>
                </div>
              </motion.a>
            </div>

            {/* Quran Sites */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
              {/* Quran Platform Integration */}
              <motion.a 
                href="https://Quran-elkareem.netlify.app"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                className=" p-8 rounded-3xl bg-black border border-gold/30 flex flex-col justify-between group overflow-hidden relative min-h-[180px]"
              >
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <BookOpen size={32} className="text-gold" />
                <div>
                  <h4 className="text-2xl font-black italic tracking-tighter uppercase mb-2 text-white leading-tight">{t.quranKareem}</h4>
                  <div className="flex items-center gap-2 text-gold text-[10px] font-black tracking-widest uppercase">
                    Launch <ArrowUpRight size={12} />
                  </div>
                </div>
              </motion.a>

              {/* Ahl Al-Quran FM */}
              <motion.a 
                href="https://Quran-fm.netlify.app"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                className=" p-8 rounded-3xl border border-gold/10 flex flex-col justify-between group bg-zinc-950/50 min-h-[180px]"
              >
                <Radio size={28} className="text-gold" />
                <div>
                  <h4 className="text-xl font-black italic tracking-tighter uppercase mb-1">{t.quranFm}</h4>
                  <div className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">Audio Resource</div>
                </div>
              </motion.a>
            </div>
          </div>
        </section>

        {/* --- COLLABORATION --- */}
        <section className="py-24 lg:py-36 bg-[#060606] px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
              <div className="flex flex-col gap-8">
                <h3 className="text-4xl sm:text-6xl font-black italic tracking-tighter uppercase leading-none">{t.contact}</h3>
                <p className="text-white/50 italic leading-relaxed max-w-md no-uppercase text-base sm:text-lg">For collaboration, lectures, or intellectual inquiries, please reach out directly through official channels.</p>
                
                <div className="flex gap-4">
                  <a href="https://www.facebook.com/profile.php?id=61584022049474" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
                    <Facebook size={18} />
                  </a>
                  <a href="mailto:Karim_ashmawy@hotmail.com" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
                    <Mail size={18} />
                  </a>
                  <a href="https://orcid.org/0009-0001-8776-4091" target="_blank" rel="noreferrer" title={t.orcidProfile} className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
                    <GraduationCap size={18} />
                  </a>
                </div>
              </div>

              <div className="p-8 sm:p-12 rounded-3xl sm:rounded-[3rem] bg-matte-black border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 blur-[80px] rounded-full" />
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-3 block">Official Inquiry</span>
                <span className="text-lg sm:text-xl md:text-2xl font-bold select-all no-uppercase text-gold block mb-6 break-all">Karim_ashmawy@hotmail.com</span>
                <div className="h-[1px] w-full bg-white/10 mb-6" />
                <div className="flex items-center gap-2 text-white/50 text-[10px] font-bold uppercase tracking-widest">
                  <MapPin size={12} />
                  Cairo, Egypt • Medina, KSA
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer id="footer" className="bg-matte-black pt-16 pb-10 border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gold/5 blur-[180px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-10 mb-10">
            <div className="text-center lg:text-left rtl:lg:text-right">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black italic tracking-tighter uppercase mb-2">{t.name}</div>
              <div className="text-gold text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase">{t.role}</div>
            </div>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-[10px] font-black tracking-[0.25em] uppercase text-white/50">
              {navItems.map(item => (
                <a key={item.label} href={item.href} className="hover:text-gold transition-colors">{item.label}</a>
              ))}
            </div>

            <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest italic no-uppercase">
              <MapPin size={12} />
              المدينة المنورة • نبروه (المنصورة)
            </div>
          </div>

          <div className="flex flex-col items-center gap-6">
             <div className="text-[56px] sm:text-[80px] lg:text-[8vw] font-black italic tracking-tighter opacity-[0.03] leading-[0.8] select-none text-center mix-blend-overlay">
                MATHAL <br /> NURUH
             </div>
             
             {/* VISITOR COUNTER */}
             <div className="flex flex-col items-center gap-4 py-8 px-10 sm:px-14 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gold/5 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] font-black tracking-[0.4em] text-gold uppercase relative z-10">Live Statistics / إحصائيات مباشرة</span>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <div className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-t from-gold/60 to-gold bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(197,160,89,0.35)]" aria-live="polite">
                    {visitors.toLocaleString()}
                  </div>
                  <div className="text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] mt-1">Unique Visitors Count</div>
                </div>
             </div>

             <p className="text-[9px] font-bold tracking-[0.4em] text-white/30 uppercase mt-6">{t.footer}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
