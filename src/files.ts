export type FileId = 'about' | 'experience' | 'projects' | 'timeline' | 'skills' | 'contact'

export type FileMeta = { id: FileId; name: string; ext: string; color: string; label: string }

export const files: FileMeta[] = [
  { id: 'about', name: 'README.md', ext: 'MD', color: '#4fc1ff', label: 'About' },
  { id: 'experience', name: 'experience.ts', ext: 'TS', color: '#3178c6', label: 'Experience' },
  { id: 'projects', name: 'projects.tsx', ext: 'TSX', color: '#61dafb', label: 'Projects' },
  { id: 'timeline', name: 'timeline.log', ext: 'LOG', color: '#a6e3a1', label: 'Timeline' },
  { id: 'skills', name: 'skills.json', ext: '{}', color: '#f9c74f', label: 'Skills' },
  { id: 'contact', name: 'contact.css', ext: 'CSS', color: '#c792ea', label: 'Contact' },
]

export const fileById = (id: FileId) => files.find((f) => f.id === id)!
