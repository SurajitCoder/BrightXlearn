
// Added React import to provide access to the React namespace for type definitions
import React from 'react';

export interface Chapter {
  id: string;
  title: string;
  description: string;
  pdfUrl: string;
}

export interface ClassGrade {
  id: number;
  label: string;
  description: string;
  chapters: Chapter[];
  color: string;
  icon: string;
}

export type NavItem = {
  label: string;
  path: string;
  icon: React.ElementType;
};
