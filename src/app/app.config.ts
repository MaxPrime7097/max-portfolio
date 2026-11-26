import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { LUCIDE_ICONS, LucideIconProvider } from 'lucide-angular';
import {
  Cpu, Shield, BarChart2, MessageSquare, BookOpen, FileText,
  Satellite, Users, Navigation, Map, Radio, Wifi,
  Eye, Star, Clock, Brain, Lock, TrendingUp,
  Leaf, CloudRain, LayoutDashboard, MessageCircle, Database, AlertTriangle,
  Rocket, FlaskConical, Microscope, Globe, Handshake, Bell,
  Code2, Layers, Server, Zap, ChevronRight, ChevronLeft, ArrowRight, ArrowLeft, ArrowDown, ArrowUp,
  Hexagon, Sparkles, Github, Linkedin, Instagram, Sun, Moon, Check, Target, ClipboardList,
  GitBranch, GitCommitHorizontal, GitCompareArrows, History, QrCode, Headphones, CalendarClock,
  Plus, Minus, X, Maximize2, RotateCcw, Award, Briefcase, GraduationCap, MapPin,
} from 'lucide-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    {
      provide: LUCIDE_ICONS,
      multi: true,
      useValue: new LucideIconProvider({
        Cpu, Shield, BarChart2, MessageSquare, BookOpen, FileText,
        Satellite, Users, Navigation, Map, Radio, Wifi,
        Eye, Star, Clock, Brain, Lock, TrendingUp,
        Leaf, CloudRain, LayoutDashboard, MessageCircle, Database, AlertTriangle,
        Rocket, FlaskConical, Microscope, Globe, Handshake, Bell,
        Code2, Layers, Server, Zap, ChevronRight, ChevronLeft, ArrowRight, ArrowLeft, ArrowDown, ArrowUp,
        Hexagon, Sparkles, Github, Linkedin, Instagram, Sun, Moon, Check, Target, ClipboardList,
        GitBranch, GitCommitHorizontal, GitCompareArrows, History, QrCode, Headphones, CalendarClock,
        Plus, Minus, X, Maximize2, RotateCcw, Award, Briefcase, GraduationCap, MapPin,
      }),
    },
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'disabled', anchorScrolling: 'enabled' }),
    ),
  ],
};
