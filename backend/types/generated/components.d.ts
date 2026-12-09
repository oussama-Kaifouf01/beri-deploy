import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsAbout extends Struct.ComponentSchema {
  collectionName: 'components_sections_about';
  info: {
    displayName: 'Pr\u00E9sentation de la fondatrice';
    icon: 'user';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    buttonLabel: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    caption: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    founded: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    imageUrl: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsArticleList extends Struct.ComponentSchema {
  collectionName: 'components_sections_article_lists';
  info: {
    displayName: 'Liste d\u2019articles';
    icon: 'bulletList';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    footnote: Schema.Attribute.Text;
    intro: Schema.Attribute.Text;
    limit: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<12>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsCallToAction extends Struct.ComponentSchema {
  collectionName: 'components_sections_call_to_actions';
  info: {
    displayName: 'Appel \u00E0 l\u2019action';
    icon: 'cursor';
  };
  attributes: {
    body: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    primaryLabel: Schema.Attribute.String;
    primaryUrl: Schema.Attribute.String;
    secondaryLabel: Schema.Attribute.String;
    secondaryUrl: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsComparison extends Struct.ComponentSchema {
  collectionName: 'components_sections_comparisons';
  info: {
    displayName: 'Comparatif et exemple';
    icon: 'layout';
  };
  attributes: {
    afterItems: Schema.Attribute.Component<'shared.list-item', true>;
    afterTitle: Schema.Attribute.String;
    beforeItems: Schema.Attribute.Component<'shared.list-item', true>;
    beforeTitle: Schema.Attribute.String;
    bottomNote: Schema.Attribute.Text;
    caseAuthor: Schema.Attribute.String;
    caseDisclaimer: Schema.Attribute.Text;
    caseEyebrow: Schema.Attribute.String;
    caseQuote: Schema.Attribute.Text;
    caseResult: Schema.Attribute.String;
    caseTitle: Schema.Attribute.String;
    comparisonTitle: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    linkLabel: Schema.Attribute.String;
    linkUrl: Schema.Attribute.String;
    shortStayRevenue: Schema.Attribute.String;
    shortStayRevenueLabel: Schema.Attribute.String;
    slogan: Schema.Attribute.String;
    standardRevenue: Schema.Attribute.String;
    standardRevenueLabel: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_sections_faqs';
  info: {
    displayName: 'Questions fr\u00E9quentes';
    icon: 'question';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.faq-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'Banni\u00E8re d\u2019accueil';
    icon: 'picture';
  };
  attributes: {
    badge: Schema.Attribute.String;
    body: Schema.Attribute.Text;
    caption: Schema.Attribute.String;
    cardActionLabel: Schema.Attribute.String;
    cardActionUrl: Schema.Attribute.String;
    cardBody: Schema.Attribute.String;
    cardEyebrow: Schema.Attribute.String;
    cardTitle: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    highlight: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    imageUrl: Schema.Attribute.String;
    note: Schema.Attribute.String;
    primaryLabel: Schema.Attribute.String;
    primaryUrl: Schema.Attribute.String;
    secondaryLabel: Schema.Attribute.String;
    secondaryUrl: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsLeadForm extends Struct.ComponentSchema {
  collectionName: 'components_sections_lead_forms';
  info: {
    displayName: 'Formulaire de contact';
    icon: 'envelop';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    formType: Schema.Attribute.Enumeration<['estimate', 'booking']> &
      Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
    submitLabel: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsPricing extends Struct.ComponentSchema {
  collectionName: 'components_sections_pricings';
  info: {
    displayName: 'Tarifs et offres';
    icon: 'priceTag';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    footnote: Schema.Attribute.Text;
    intro: Schema.Attribute.Text;
    offerDescription: Schema.Attribute.Text;
    offerEyebrow: Schema.Attribute.String;
    offerTitle: Schema.Attribute.String;
    plans: Schema.Attribute.Component<'shared.pricing-plan', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsProcess extends Struct.ComponentSchema {
  collectionName: 'components_sections_processes';
  info: {
    displayName: '\u00C9tapes de collaboration';
    icon: 'arrowRight';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    steps: Schema.Attribute.Component<'shared.step', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsRichText extends Struct.ComponentSchema {
  collectionName: 'components_sections_rich_texts';
  info: {
    displayName: 'Texte';
    icon: 'alignLeft';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsServiceGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_service_grids';
  info: {
    displayName: 'Grille de services';
    icon: 'grid';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    cards: Schema.Attribute.Component<'shared.service-card', true>;
    eyebrow: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    limit: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsStats extends Struct.ComponentSchema {
  collectionName: 'components_sections_stats';
  info: {
    displayName: 'Bandeau de chiffres';
    icon: 'chartBubble';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.stat', true>;
  };
}

export interface SectionsTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_sections_testimonials';
  info: {
    displayName: 'T\u00E9moignage client';
    icon: 'quote';
  };
  attributes: {
    author: Schema.Attribute.String;
    buttonLabel: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
    rating: Schema.Attribute.String;
  };
}

export interface SectionsValues extends Struct.ComponentSchema {
  collectionName: 'components_sections_values';
  info: {
    displayName: 'Valeurs';
    icon: 'star';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.value-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    displayName: 'Question fr\u00E9quente';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedListItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_list_items';
  info: {
    displayName: '\u00C9l\u00E9ment de liste';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_links';
  info: {
    displayName: 'Lien de navigation';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPriceFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_price_features';
  info: {
    displayName: '\u00C9l\u00E9ment inclus';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_shared_pricing_plans';
  info: {
    displayName: 'Offre tarifaire';
    icon: 'priceTag';
  };
  attributes: {
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'shared.price-feature', true>;
    highlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    priceDescription: Schema.Attribute.String;
  };
}

export interface SharedServiceCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_service_cards';
  info: {
    displayName: 'Carte de service';
    icon: 'grid';
  };
  attributes: {
    detail: Schema.Attribute.RichText;
    group: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imageUrl: Schema.Attribute.String;
    summary: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'R\u00E9seau social';
    icon: 'link';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      ['instagram', 'linkedin', 'facebook', 'tiktok']
    > &
      Schema.Attribute.DefaultTo<'instagram'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_stats';
  info: {
    displayName: 'Chiffre cl\u00E9';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_steps';
  info: {
    displayName: '\u00C9tape';
    icon: 'arrowRight';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedValueCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_value_cards';
  info: {
    displayName: 'Valeur';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'sections.about': SectionsAbout;
      'sections.article-list': SectionsArticleList;
      'sections.call-to-action': SectionsCallToAction;
      'sections.comparison': SectionsComparison;
      'sections.faq': SectionsFaq;
      'sections.hero': SectionsHero;
      'sections.lead-form': SectionsLeadForm;
      'sections.pricing': SectionsPricing;
      'sections.process': SectionsProcess;
      'sections.rich-text': SectionsRichText;
      'sections.service-grid': SectionsServiceGrid;
      'sections.stats': SectionsStats;
      'sections.testimonial': SectionsTestimonial;
      'sections.values': SectionsValues;
      'shared.faq-item': SharedFaqItem;
      'shared.list-item': SharedListItem;
      'shared.nav-link': SharedNavLink;
      'shared.price-feature': SharedPriceFeature;
      'shared.pricing-plan': SharedPricingPlan;
      'shared.service-card': SharedServiceCard;
      'shared.social-link': SharedSocialLink;
      'shared.stat': SharedStat;
      'shared.step': SharedStep;
      'shared.value-card': SharedValueCard;
    }
  }
}
