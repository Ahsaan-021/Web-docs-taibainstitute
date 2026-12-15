import { BookOpen, Download, Layout, Puzzle, Frame, Navigation, PenTool, ShoppingCart, Database, MoveRight, Rocket, Sparkles, Wrench, Zap, Users, GraduationCap } from "lucide-react";

export const ICONS = { BookOpen, Download, Layout, Puzzle, Frame, Navigation, PenTool, ShoppingCart, Database, MoveRight, Rocket, Sparkles, Wrench, Zap, Users, GraduationCap } as const;
export const ICON_KEYS = Object.keys(ICONS) as (keyof typeof ICONS)[];
