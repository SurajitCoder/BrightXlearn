
import React from 'react';
import { Home, FolderCode, Mail, Code, Image, Trophy, Compass, BookOpen, Laptop, Brain, ShieldCheck, MessageCircle, Phone, MapPin, Youtube, Calendar, Terminal, FileCode, Globe, Zap } from 'lucide-react';
import { NavItem, ClassGrade, Chapter } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Projects', path: '/projects', icon: FolderCode },
  { label: 'Coding', path: '/coding', icon: Code },
  { label: 'Gallery', path: '/gallery', icon: Image },
  { label: 'Challenges', path: '/challenges', icon: Trophy },
  { label: 'Explore', path: '/explore', icon: Compass },
  { label: 'Contact', path: '/contact', icon: Mail },
];

export const CODING_LANGUAGES = [
  {
    id: 'python',
    name: 'Python',
    description: 'Master the most popular language for AI and Data Science.',
    icon: Terminal,
    color: 'bg-yellow-100 text-yellow-700',
    compilerUrl: 'https://onecompiler.com/embed/python?hideLanguageSelection=true&hideBottomAd=true'
  },
  {
    id: 'java',
    name: 'Java',
    description: 'Learn robust enterprise-grade application development.',
    icon: FileCode,
    color: 'bg-red-100 text-red-700',
    compilerUrl: 'https://onecompiler.com/embed/java?hideLanguageSelection=true&hideBottomAd=true'
  },
  {
    id: 'web',
    name: 'HTML/CSS/JS',
    description: 'Build stunning, interactive websites and modern web apps.',
    icon: Globe,
    color: 'bg-blue-100 text-blue-700',
    compilerUrl: 'https://onecompiler.com/embed/html?hideLanguageSelection=true&hideBottomAd=true'
  }
];

export const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800', label: 'Coding Workshop', class: 10 },
  { url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800', label: 'Group Discussion', class: 8 },
  { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800', label: 'Hardware Lab', class: 5 },
  { url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800', label: 'Digital Design', class: 12 },
  { url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800', label: 'Presentation Day', class: 9 },
  { url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800', label: 'Project Review', class: 11 },
  { url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800', label: 'Robotics Lab', class: 7 },
  { url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800', label: 'Code Debugging Session', class: 6 },
  { url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800', label: 'Mentor Guidance', class: 4 },
  { url: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=800', label: 'VR Tech Expo', class: 12 },
  { url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800', label: 'Pair Programming', class: 10 },
  { url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800', label: 'Annual Tech Fest', class: 3 },
];

export const TESTIMONIALS = [
  {
    name: 'Rahul Sharma',
    review: 'BrightXLearn changed how I view computer science. The practical approach is unmatched in our area.',
    photo: 'https://i.pravatar.cc/150?u=rahul',
    grade: 'Class 10'
  },
  {
    name: 'Priya Das',
    review: 'The teachers are patient and the chapters are very easy to follow. I love the coding challenges!',
    photo: 'https://i.pravatar.cc/150?u=priya',
    grade: 'Class 8'
  },
  {
    name: 'Ankit Mondal',
    review: 'Best computer tuition in Diamond Harbour. The PDF notes are very helpful for my exams.',
    photo: 'https://i.pravatar.cc/150?u=ankit',
    grade: 'Class 12'
  }
];

export const UPCOMING_EVENTS = [
  {
    title: 'Annual Coding Hackathon 2024',
    date: 'Dec 15, 2024',
    description: 'A 24-hour challenge for Class 8-12 to build innovative web apps.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800',
    type: 'Competition'
  },
  {
    title: 'AI & Robotics Workshop',
    date: 'Jan 10, 2025',
    description: 'Hands-on experience with Arduino and basic machine learning models.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800',
    type: 'Workshop'
  }
];

export const YOUTUBE_VIDEOS = [
  {
    title: 'Python for Beginners - Class 1',
    videoId: 'kqtD5dpn9C8',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800',
    views: '1.2K views'
  },
  {
    title: 'How to Build Your First Website',
    videoId: 'qz0aGYrrlhU',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800',
    views: '850 views'
  }
];

export const CONTACT_INFO = [
  {
    title: 'WhatsApp',
    value: '+91 7477753450',
    icon: MessageCircle,
    color: 'bg-green-100 text-green-600',
    link: 'https://wa.me/917477753450',
    cta: 'Chat Now'
  },
  {
    title: 'Email',
    value: 'brightxlearn@gmail.com',
    icon: Mail,
    color: 'bg-blue-100 text-blue-600',
    link: 'mailto:brightxlearn@gmail.com',
    cta: 'Send Mail'
  },
  {
    title: 'Call Us',
    value: '+91 7477753450',
    icon: Phone,
    color: 'bg-indigo-100 text-indigo-600',
    link: 'tel:+917477753450',
    cta: 'Call Direct'
  },
  {
    title: 'Address',
    value: 'Diamond Harbour, Ward No. 4, 743331',
    icon: MapPin,
    color: 'bg-red-100 text-red-600',
    link: 'https://maps.google.com/?q=Near+Bhagabanpur+Sporting+Club,+Diamond+Harbour',
    cta: 'Get Directions'
  }
];

export const WHY_US_CARDS = [
  {
    title: 'Strong Fundamentals',
    description: 'We focus on building a deep understanding of core concepts and logical reasoning from the ground up.',
    icon: Brain,
    color: 'bg-cyan-100 text-[#00a5bc]'
  },
  {
    title: 'Interactive Learning',
    description: 'Our sessions are designed to be highly engaging with live projects and collaborative coding challenges.',
    icon: Laptop,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    title: 'Practical & Coding Skills',
    description: 'Students gain real-world experience by developing functional software, websites, and digital tools.',
    icon: Zap,
    color: 'bg-emerald-100 text-emerald-600'
  }
];

const generateChapters = (grade: number) => [
  { 
    id: `c1-${grade}`, 
    title: 'Introduction to Systems', 
    description: 'Fundamentals of hardware and software components.',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' 
  },
  { 
    id: `c2-${grade}`, 
    title: 'Logic & Reasoning', 
    description: 'Algorithmic thinking and problem solving basics.',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  { 
    id: `c3-${grade}`, 
    title: 'Coding Essentials', 
    description: `Specific ${grade > 8 ? 'Programming' : 'Block-based'} exercises for grade ${grade}.`,
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
];

export const CLASSES: ClassGrade[] = Array.from({ length: 10 }, (_, i) => {
  const grade = i + 3;
  const colors = ['bg-pink-500', 'bg-purple-500', 'bg-indigo-500', 'bg-blue-500', 'bg-teal-500', 'bg-emerald-500', 'bg-orange-500', 'bg-red-500', 'bg-cyan-500', 'bg-violet-500'];
  return {
    id: grade,
    label: `Class ${grade}`,
    description: `Curriculum designed specifically for Grade ${grade} students focusing on ${grade > 8 ? 'Advanced Development' : 'Creative Computing'}.`,
    chapters: generateChapters(grade),
    color: colors[i],
    icon: grade > 8 ? 'code' : 'layout'
  };
});
