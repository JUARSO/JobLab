import { Component } from '@angular/core';

type BgType     = 'color' | 'gradient' | 'image';
type LayoutType = 'left' | 'right';

export interface CardItem {
  id: number; title: string; description: string;
  icon: string; bgType: 'color' | 'image'; bgColor: string; bgImage: string | null; expanded: boolean;
}

export interface ImageCard {
  id: number; image: string | null; title: string; description: string; expanded: boolean;
}

export interface StatItem {
  id: number; value: string; label: string;
}

export interface Paragraph {
  id: number; text: string;
}

@Component({
  selector: 'app-company-onboarding',
  templateUrl: './company-onboarding.page.html',
  styleUrls: ['./company-onboarding.page.scss'],
  standalone: false
})
export class CompanyOnboardingPage {
  // ── UI State ──────────────────────────────────────────────
  activeSegment: 'info' | 'page' = 'info';
  isPreviewMode = false;

  // ── Basic Info ────────────────────────────────────────────
  company = { name: 'TechCorp Solutions', industry: 'tech', description: '', website: '' };
  logoUrl: string | null = null;
  selectedColor = '#6C63FF';

  readonly brandColors = ['#6C63FF', '#00D4AA', '#FF6B9D', '#FF8C42', '#2196F3', '#4CAF50', '#9C27B0', '#F44336'];

  readonly industryLabels: Record<string, string> = {
    tech: 'Tecnología & Software', finance: 'Finanzas & Banca',
    health: 'Salud & Bienestar',   education: 'Educación',
    retail: 'Retail & Comercio',   manufacturing: 'Manufactura', other: 'Otro'
  };

  // ── Section visibility ────────────────────────────────────
  sections = {
    hero:       { enabled: true,  expanded: true  },
    cards:      { enabled: true,  expanded: false },
    featured:   { enabled: false, expanded: false },
    imageCards: { enabled: false, expanded: false },
    moreInfo:   { enabled: false, expanded: false }
  };

  // ── Hero ──────────────────────────────────────────────────
  hero = {
    bgType: 'gradient' as BgType, bgColor: '#6C63FF', bgColor2: '#00D4AA',
    bgImage: null as string | null,
    subtitle: '✨ Innovación · Cultura · Crecimiento'
  };

  // ── Icon Cards ────────────────────────────────────────────
  cardsSection = {
    title: 'Por qué trabajar con nosotros',
    items: [
      { id: 1, title: 'Innovación',  description: 'Equipos ágiles con ideas disruptivas',     icon: 'bulb-outline',             bgType: 'color' as 'color'|'image', bgColor: '#6C63FF', bgImage: null, expanded: false },
      { id: 2, title: 'Crecimiento', description: 'Planes de carrera personalizados',          icon: 'trending-up-outline',      bgType: 'color' as 'color'|'image', bgColor: '#00D4AA', bgImage: null, expanded: false },
      { id: 3, title: 'Beneficios',  description: 'Seguro médico, bonos y trabajo remoto',     icon: 'shield-checkmark-outline', bgType: 'color' as 'color'|'image', bgColor: '#FF6B9D', bgImage: null, expanded: false }
    ] as CardItem[]
  };

  // ── Featured (card+text+img) ──────────────────────────────
  featured = {
    layout: 'left' as LayoutType, image: null as string | null,
    title: 'Únete a nuestro equipo global',
    body: 'Somos una empresa apasionada por la tecnología y las personas. Buscamos talento que quiera crecer y dejar huella.',
    ctaText: 'Ver todas las vacantes'
  };

  // ── Image Cards (NEW) ─────────────────────────────────────
  imageCardsSection = {
    title: 'Nuestro equipo y cultura',
    items: [
      { id: 1, image: null as string|null, title: 'Equipo de Ingeniería',  description: 'Líderes técnicos apasionados por la innovación', expanded: false },
      { id: 2, image: null as string|null, title: 'Nuestra Cultura',       description: 'Ambiente colaborativo, inclusivo y dinámico',    expanded: false }
    ] as ImageCard[]
  };

  // ── More Info (NEW) ───────────────────────────────────────
  moreInfoSection = {
    title: 'Acerca de nosotros',
    paragraphs: [
      { id: 1, text: 'Somos una empresa en constante crecimiento enfocada en crear soluciones tecnológicas de impacto global.' }
    ] as Paragraph[],
    showStats: true,
    stats: [
      { id: 1, value: '5+',  label: 'Años de experiencia' },
      { id: 2, value: '50+', label: 'Empleados' },
      { id: 3, value: '10',  label: 'Países' }
    ] as StatItem[]
  };

  // ── Preview mock data ─────────────────────────────────────
  readonly previewJobs = [
    { title: 'Senior Frontend Developer', dept: 'Ingeniería', type: 'Remoto',     match: 95, color: '#6C63FF' },
    { title: 'Product Manager',           dept: 'Producto',   type: 'Híbrido',    match: 88, color: '#00D4AA' },
    { title: 'UX/UI Designer',            dept: 'Diseño',     type: 'Presencial', match: 92, color: '#FF6B9D' }
  ];

  readonly cardIcons = [
    'bulb-outline', 'trending-up-outline', 'shield-checkmark-outline', 'heart-outline',
    'people-outline', 'star-outline', 'trophy-outline', 'leaf-outline', 'earth-outline', 'home-outline'
  ];

  // ── Image upload ──────────────────────────────────────────
  private pickImage(cb: (url: string) => void) {
    const el = document.createElement('input');
    el.type = 'file'; el.accept = 'image/*';
    el.onchange = (e: Event) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) { const r = new FileReader(); r.onload = () => cb(r.result as string); r.readAsDataURL(file); }
    };
    el.click();
  }

  triggerLogoUpload()                     { this.pickImage(u => this.logoUrl = u); }
  triggerHeroImageUpload()                { this.pickImage(u => { this.hero.bgImage = u; this.hero.bgType = 'image'; }); }
  triggerCardImageUpload(c: CardItem)     { this.pickImage(u => { c.bgImage = u; c.bgType = 'image'; }); }
  triggerFeaturedImageUpload()            { this.pickImage(u => this.featured.image = u); }
  triggerImageCardUpload(c: ImageCard)    { this.pickImage(u => c.image = u); }

  // ── Color selection ───────────────────────────────────────
  selectBrandColor(c: string)             { this.selectedColor = c; }
  selectHeroBg(c: string)                 { this.hero.bgColor = c;  this.hero.bgType = 'color'; }
  selectHeroBg2(c: string)                { this.hero.bgColor2 = c; this.hero.bgType = 'gradient'; }
  selectCardBg(card: CardItem, c: string) { card.bgColor = c; card.bgType = 'color'; }

  // ── Icon Cards management ─────────────────────────────────
  addCard()                   { this.cardsSection.items.push({ id: Date.now(), title: 'Nueva tarjeta', description: 'Describe este beneficio', icon: 'star-outline', bgType: 'color', bgColor: '#6C63FF', bgImage: null, expanded: true }); }
  removeCard(id: number)      { this.cardsSection.items = this.cardsSection.items.filter(c => c.id !== id); }
  toggleCardExpand(c: CardItem) { c.expanded = !c.expanded; }

  // ── Image Cards management ────────────────────────────────
  addImageCard()               { this.imageCardsSection.items.push({ id: Date.now(), image: null, title: 'Nueva sección', description: 'Describe este aspecto de tu empresa', expanded: true }); }
  removeImageCard(id: number)  { this.imageCardsSection.items = this.imageCardsSection.items.filter(c => c.id !== id); }
  toggleImageCardExpand(c: ImageCard) { c.expanded = !c.expanded; }

  // ── More Info management ──────────────────────────────────
  addParagraph()               { this.moreInfoSection.paragraphs.push({ id: Date.now(), text: '' }); }
  removeParagraph(id: number)  { this.moreInfoSection.paragraphs = this.moreInfoSection.paragraphs.filter(p => p.id !== id); }
  addStat()                    { this.moreInfoSection.stats.push({ id: Date.now(), value: '', label: '' }); }
  removeStat(id: number)       { this.moreInfoSection.stats = this.moreInfoSection.stats.filter(s => s.id !== id); }

  // ── Section expand/collapse ───────────────────────────────
  toggleExpand(k: 'hero' | 'cards' | 'featured' | 'imageCards' | 'moreInfo') { this.sections[k].expanded = !this.sections[k].expanded; }

  // ── Style helpers ─────────────────────────────────────────
  getHeroBg(): string {
    if (this.hero.bgType === 'gradient') return `linear-gradient(135deg, ${this.hero.bgColor} 0%, ${this.hero.bgColor2} 100%)`;
    return this.hero.bgColor;
  }
  getHeroStyle(): Record<string, string> {
    if (this.hero.bgType === 'image' && this.hero.bgImage)
      return { 'background-image': `url(${this.hero.bgImage})`, 'background-size': 'cover', 'background-position': 'center' };
    return { 'background': this.getHeroBg() };
  }
  getCardStyle(card: CardItem): Record<string, string> {
    if (card.bgType === 'image' && card.bgImage)
      return { 'background-image': `url(${card.bgImage})`, 'background-size': 'cover', 'background-position': 'center' };
    return { 'background': card.bgColor };
  }

  getIndustryLabel() { return this.industryLabels[this.company.industry] ?? 'Tecnología & Software'; }
  isFormValid()      { return this.company.name.trim().length > 0; }
}
