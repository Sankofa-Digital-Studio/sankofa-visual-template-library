import { BookOpen, ChevronLeft, ChevronRight, Download, FileText, Folder, Home, Keyboard, LayoutGrid, Presentation, Settings, Table2, UserRound, Zap } from 'lucide-react';

// A single semantic vocabulary for reusable Sankofa navigation and compact actions.
// Hosts supply a semantic name, not a visually similar but unrelated symbol.
export const semanticIcons = Object.freeze({
  overview: Home, home: Home, library: LayoutGrid, components: LayoutGrid,
  saved: Download, docs: BookOpen, settings: Settings, profile: UserRound,
  typing: Keyboard, shortcuts: Zap, documents: FileText, spreadsheets: Table2,
  presentations: Presentation, filing: Folder, previous: ChevronLeft, next: ChevronRight,
});
