import { Store } from '../store/store.js';

export const LANGUAGES = [
  { code: 'en', name: 'English',   nativeName: 'English',   flag: '🇺🇸' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
  { code: 'es', name: 'Spanish',   nativeName: 'Español',   flag: '🇪🇸' },
  { code: 'fr', name: 'French',    nativeName: 'Français',  flag: '🇫🇷' },
];

const dict = {
  en: {
    'nav.home': 'Home', 'nav.explore': 'Explore', 'nav.trips': 'Trips',
    'nav.feed': 'Feed', 'nav.safety': 'Safety', 'nav.profile': 'Profile',
    'nav.compose': 'New post',

    'common.seeAll': 'See all', 'common.save': 'Save', 'common.cancel': 'Cancel',

    'home.greeting.morning': 'Good morning,', 'home.greeting.afternoon': 'Good afternoon,', 'home.greeting.evening': 'Good evening,',
    'home.section.nextTrip': 'Next trip', 'home.section.quickActions': 'Quick actions', 'home.section.curated': 'Curated for you',
    'home.weather.label': 'Weather', 'home.reservations.label': 'Reservations',
    'home.quickAction.explore': 'Explore', 'home.quickAction.itinerary': 'Itinerary',
    'home.quickAction.safety': 'Safety', 'home.quickAction.currency': 'Currency',
    'home.safetyStrip.title': "You're protected", 'home.safetyStrip.sub': 'Live location · last checked 2 min ago',
    'home.aiBanner.title': 'AI Travel Planner', 'home.aiBanner.sub': 'Get personalized trip ideas in seconds',
    'home.emptyTrip.title': 'No upcoming trips yet', 'home.emptyTrip.sub': 'Explore destinations and add one to your trips to see it here.', 'home.emptyTrip.cta': 'Explore destinations',

    'page.explore.title': 'Explore', 'page.trips.title': 'My trips', 'page.feed.title': 'Community feed',
    'page.safety.title': 'Safety', 'page.profile.title': 'Profile', 'page.notifications.title': 'Notifications',
    'page.booking.title': 'Confirm trip', 'page.payment.title': 'Payment', 'page.currency.title': 'Currency',
    'page.language.title': 'Language', 'page.aiPlanner.title': 'AI Travel Planner',

    'explore.section.trending': 'Trending now', 'explore.section.all': 'All destinations',

    'profile.section.preferences': 'Preferences', 'profile.section.account': 'Account',
    'profile.darkMode.title': 'Dark mode', 'profile.darkMode.sub': 'Easier on the eyes at night',
    'profile.location.title': 'Location sharing', 'profile.location.sub': 'Share live location with contacts',
    'profile.pushNotif.title': 'Push notifications', 'profile.pushNotif.sub': 'Trip updates & alerts',
    'profile.language.title': 'Language', 'profile.language.sub': 'App display language',
    'profile.currency.title': 'Currency', 'profile.currency.sub': 'Prices shown across the app',
    'profile.paymentMethods.title': 'Payment methods',
    'profile.emergencyContacts.title': 'Emergency contacts',
    'profile.notifHistory.title': 'Notification history',
    'profile.help.title': 'Help & support',
    'profile.resetData.title': 'Reset demo data', 'profile.resetData.sub': 'Restore default trips & settings',
    'profile.logout.title': 'Log out',

    'login.tagline': 'Travel boldly. Stay protected.',
    'login.tab.signin': 'Sign in', 'login.tab.signup': 'Create account',
    'login.divider': 'or use email',
    'login.forgot': 'Forgot password?',
    'login.submit.signin': 'Sign in', 'login.submit.signup': 'Create account',
    'login.social.google': 'Google', 'login.social.apple': 'Apple',

    'currency.subtitle': 'Choose the currency used to show prices across Vouya.',
    'currency.save': 'Save currency',
    'language.subtitle': 'Choose the language used across the Vouya app.',
    'language.save': 'Save language',

    'ai.placeholder': 'Ask about destinations, budgets, safety…',
    'ai.welcome': "Hi! I'm your Vouya AI Travel Planner ✨ Tell me where you'd like to go, your budget, or what kind of trip you're dreaming of — I'll help you plan it safely.",
  },
  pt: {
    'nav.home': 'Início', 'nav.explore': 'Explorar', 'nav.trips': 'Viagens',
    'nav.feed': 'Feed', 'nav.safety': 'Segurança', 'nav.profile': 'Perfil',
    'nav.compose': 'Nova postagem',

    'common.seeAll': 'Ver tudo', 'common.save': 'Salvar', 'common.cancel': 'Cancelar',

    'home.greeting.morning': 'Bom dia,', 'home.greeting.afternoon': 'Boa tarde,', 'home.greeting.evening': 'Boa noite,',
    'home.section.nextTrip': 'Próxima viagem', 'home.section.quickActions': 'Ações rápidas', 'home.section.curated': 'Selecionado para você',
    'home.weather.label': 'Clima', 'home.reservations.label': 'Reservas',
    'home.quickAction.explore': 'Explorar', 'home.quickAction.itinerary': 'Roteiro',
    'home.quickAction.safety': 'Segurança', 'home.quickAction.currency': 'Moeda',
    'home.safetyStrip.title': 'Você está protegida', 'home.safetyStrip.sub': 'Localização ao vivo · verificado há 2 min',
    'home.aiBanner.title': 'Planejador de Viagem com IA', 'home.aiBanner.sub': 'Receba ideias de viagem personalizadas em segundos',
    'home.emptyTrip.title': 'Nenhuma viagem futura ainda', 'home.emptyTrip.sub': 'Explore destinos e adicione um às suas viagens para vê-lo aqui.', 'home.emptyTrip.cta': 'Explorar destinos',

    'page.explore.title': 'Explorar', 'page.trips.title': 'Minhas viagens', 'page.feed.title': 'Feed da comunidade',
    'page.safety.title': 'Segurança', 'page.profile.title': 'Perfil', 'page.notifications.title': 'Notificações',
    'page.booking.title': 'Confirmar viagem', 'page.payment.title': 'Pagamento', 'page.currency.title': 'Moeda',
    'page.language.title': 'Idioma', 'page.aiPlanner.title': 'Planejador de Viagem com IA',

    'explore.section.trending': 'Em alta agora', 'explore.section.all': 'Todos os destinos',

    'profile.section.preferences': 'Preferências', 'profile.section.account': 'Conta',
    'profile.darkMode.title': 'Modo escuro', 'profile.darkMode.sub': 'Mais confortável à noite',
    'profile.location.title': 'Compartilhar localização', 'profile.location.sub': 'Compartilhe sua localização ao vivo com contatos',
    'profile.pushNotif.title': 'Notificações push', 'profile.pushNotif.sub': 'Atualizações de viagem e alertas',
    'profile.language.title': 'Idioma', 'profile.language.sub': 'Idioma de exibição do app',
    'profile.currency.title': 'Moeda', 'profile.currency.sub': 'Preços exibidos em todo o app',
    'profile.paymentMethods.title': 'Formas de pagamento',
    'profile.emergencyContacts.title': 'Contatos de emergência',
    'profile.notifHistory.title': 'Histórico de notificações',
    'profile.help.title': 'Ajuda e suporte',
    'profile.resetData.title': 'Redefinir dados de demonstração', 'profile.resetData.sub': 'Restaurar viagens e configurações padrão',
    'profile.logout.title': 'Sair',

    'login.tagline': 'Viaje com ousadia. Fique protegida.',
    'login.tab.signin': 'Entrar', 'login.tab.signup': 'Criar conta',
    'login.divider': 'ou use seu e-mail',
    'login.forgot': 'Esqueceu a senha?',
    'login.submit.signin': 'Entrar', 'login.submit.signup': 'Criar conta',
    'login.social.google': 'Google', 'login.social.apple': 'Apple',

    'currency.subtitle': 'Escolha a moeda usada para exibir os preços no Vouya.',
    'currency.save': 'Salvar moeda',
    'language.subtitle': 'Escolha o idioma usado no aplicativo Vouya.',
    'language.save': 'Salvar idioma',

    'ai.placeholder': 'Pergunte sobre destinos, orçamento, segurança…',
    'ai.welcome': 'Oi! Eu sou a Planejadora de Viagem com IA da Vouya ✨ Me conte para onde você quer ir, seu orçamento, ou que tipo de viagem você está sonhando — vou te ajudar a planejar com segurança.',
  },
  es: {
    'nav.home': 'Inicio', 'nav.explore': 'Explorar', 'nav.trips': 'Viajes',
    'nav.feed': 'Feed', 'nav.safety': 'Seguridad', 'nav.profile': 'Perfil',
    'nav.compose': 'Nueva publicación',

    'common.seeAll': 'Ver todo', 'common.save': 'Guardar', 'common.cancel': 'Cancelar',

    'home.greeting.morning': 'Buenos días,', 'home.greeting.afternoon': 'Buenas tardes,', 'home.greeting.evening': 'Buenas noches,',
    'home.section.nextTrip': 'Próximo viaje', 'home.section.quickActions': 'Acciones rápidas', 'home.section.curated': 'Seleccionado para ti',
    'home.weather.label': 'Clima', 'home.reservations.label': 'Reservas',
    'home.quickAction.explore': 'Explorar', 'home.quickAction.itinerary': 'Itinerario',
    'home.quickAction.safety': 'Seguridad', 'home.quickAction.currency': 'Moneda',
    'home.safetyStrip.title': 'Estás protegida', 'home.safetyStrip.sub': 'Ubicación en vivo · verificado hace 2 min',
    'home.aiBanner.title': 'Planificador de Viajes con IA', 'home.aiBanner.sub': 'Obtén ideas de viaje personalizadas en segundos',
    'home.emptyTrip.title': 'Aún no tienes próximos viajes', 'home.emptyTrip.sub': 'Explora destinos y agrega uno a tus viajes para verlo aquí.', 'home.emptyTrip.cta': 'Explorar destinos',

    'page.explore.title': 'Explorar', 'page.trips.title': 'Mis viajes', 'page.feed.title': 'Feed de la comunidad',
    'page.safety.title': 'Seguridad', 'page.profile.title': 'Perfil', 'page.notifications.title': 'Notificaciones',
    'page.booking.title': 'Confirmar viaje', 'page.payment.title': 'Pago', 'page.currency.title': 'Moneda',
    'page.language.title': 'Idioma', 'page.aiPlanner.title': 'Planificador de Viajes con IA',

    'explore.section.trending': 'Tendencias', 'explore.section.all': 'Todos los destinos',

    'profile.section.preferences': 'Preferencias', 'profile.section.account': 'Cuenta',
    'profile.darkMode.title': 'Modo oscuro', 'profile.darkMode.sub': 'Más cómodo por la noche',
    'profile.location.title': 'Compartir ubicación', 'profile.location.sub': 'Comparte tu ubicación en vivo con tus contactos',
    'profile.pushNotif.title': 'Notificaciones push', 'profile.pushNotif.sub': 'Actualizaciones de viaje y alertas',
    'profile.language.title': 'Idioma', 'profile.language.sub': 'Idioma de la aplicación',
    'profile.currency.title': 'Moneda', 'profile.currency.sub': 'Precios mostrados en toda la app',
    'profile.paymentMethods.title': 'Métodos de pago',
    'profile.emergencyContacts.title': 'Contactos de emergencia',
    'profile.notifHistory.title': 'Historial de notificaciones',
    'profile.help.title': 'Ayuda y soporte',
    'profile.resetData.title': 'Restablecer datos de demostración', 'profile.resetData.sub': 'Restaurar viajes y configuración predeterminada',
    'profile.logout.title': 'Cerrar sesión',

    'login.tagline': 'Viaja con audacia. Mantente protegida.',
    'login.tab.signin': 'Iniciar sesión', 'login.tab.signup': 'Crear cuenta',
    'login.divider': 'o usa tu correo',
    'login.forgot': '¿Olvidaste tu contraseña?',
    'login.submit.signin': 'Iniciar sesión', 'login.submit.signup': 'Crear cuenta',
    'login.social.google': 'Google', 'login.social.apple': 'Apple',

    'currency.subtitle': 'Elige la moneda usada para mostrar los precios en Vouya.',
    'currency.save': 'Guardar moneda',
    'language.subtitle': 'Elige el idioma usado en la aplicación Vouya.',
    'language.save': 'Guardar idioma',

    'ai.placeholder': 'Pregunta sobre destinos, presupuesto, seguridad…',
    'ai.welcome': '¡Hola! Soy tu Planificadora de Viajes con IA de Vouya ✨ Cuéntame a dónde quieres ir, tu presupuesto o qué tipo de viaje estás soñando — te ayudaré a planificarlo de forma segura.',
  },
  fr: {
    'nav.home': 'Accueil', 'nav.explore': 'Explorer', 'nav.trips': 'Voyages',
    'nav.feed': 'Fil', 'nav.safety': 'Sécurité', 'nav.profile': 'Profil',
    'nav.compose': 'Nouvelle publication',

    'common.seeAll': 'Tout voir', 'common.save': 'Enregistrer', 'common.cancel': 'Annuler',

    'home.greeting.morning': 'Bonjour,', 'home.greeting.afternoon': 'Bon après-midi,', 'home.greeting.evening': 'Bonsoir,',
    'home.section.nextTrip': 'Prochain voyage', 'home.section.quickActions': 'Actions rapides', 'home.section.curated': 'Sélectionné pour vous',
    'home.weather.label': 'Météo', 'home.reservations.label': 'Réservations',
    'home.quickAction.explore': 'Explorer', 'home.quickAction.itinerary': 'Itinéraire',
    'home.quickAction.safety': 'Sécurité', 'home.quickAction.currency': 'Devise',
    'home.safetyStrip.title': 'Vous êtes protégée', 'home.safetyStrip.sub': 'Position en direct · vérifiée il y a 2 min',
    'home.aiBanner.title': 'Planificateur de Voyage IA', 'home.aiBanner.sub': 'Obtenez des idées de voyage personnalisées en quelques secondes',
    'home.emptyTrip.title': 'Aucun voyage à venir', 'home.emptyTrip.sub': "Explorez des destinations et ajoutez-en une à vos voyages pour la voir ici.", 'home.emptyTrip.cta': 'Explorer les destinations',

    'page.explore.title': 'Explorer', 'page.trips.title': 'Mes voyages', 'page.feed.title': 'Fil de la communauté',
    'page.safety.title': 'Sécurité', 'page.profile.title': 'Profil', 'page.notifications.title': 'Notifications',
    'page.booking.title': 'Confirmer le voyage', 'page.payment.title': 'Paiement', 'page.currency.title': 'Devise',
    'page.language.title': 'Langue', 'page.aiPlanner.title': 'Planificateur de Voyage IA',

    'explore.section.trending': 'Tendances', 'explore.section.all': 'Toutes les destinations',

    'profile.section.preferences': 'Préférences', 'profile.section.account': 'Compte',
    'profile.darkMode.title': 'Mode sombre', 'profile.darkMode.sub': 'Plus reposant la nuit',
    'profile.location.title': 'Partage de localisation', 'profile.location.sub': 'Partagez votre position en direct avec vos contacts',
    'profile.pushNotif.title': 'Notifications push', 'profile.pushNotif.sub': 'Mises à jour de voyage et alertes',
    'profile.language.title': 'Langue', 'profile.language.sub': "Langue d'affichage de l'application",
    'profile.currency.title': 'Devise', 'profile.currency.sub': "Prix affichés dans toute l'application",
    'profile.paymentMethods.title': 'Moyens de paiement',
    'profile.emergencyContacts.title': "Contacts d'urgence",
    'profile.notifHistory.title': 'Historique des notifications',
    'profile.help.title': 'Aide et support',
    'profile.resetData.title': 'Réinitialiser les données de démo', 'profile.resetData.sub': 'Restaurer les voyages et paramètres par défaut',
    'profile.logout.title': 'Se déconnecter',

    'login.tagline': 'Voyagez avec audace. Restez protégée.',
    'login.tab.signin': 'Connexion', 'login.tab.signup': 'Créer un compte',
    'login.divider': 'ou utilisez votre e-mail',
    'login.forgot': 'Mot de passe oublié ?',
    'login.submit.signin': 'Connexion', 'login.submit.signup': 'Créer un compte',
    'login.social.google': 'Google', 'login.social.apple': 'Apple',

    'currency.subtitle': "Choisissez la devise utilisée pour afficher les prix sur Vouya.",
    'currency.save': 'Enregistrer la devise',
    'language.subtitle': "Choisissez la langue utilisée dans l'application Vouya.",
    'language.save': 'Enregistrer la langue',

    'ai.placeholder': 'Demandez des destinations, budgets, sécurité…',
    'ai.welcome': "Bonjour ! Je suis votre Planificatrice de Voyage IA Vouya ✨ Dites-moi où vous voulez aller, votre budget, ou le type de voyage dont vous rêvez — je vous aiderai à le planifier en toute sécurité.",
  },
};

export function getLang() {
  return Store.getState()?.settings?.language || 'en';
}

export function t(key) {
  const lang = getLang();
  return dict[lang]?.[key] ?? dict.en[key] ?? key;
}

export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
}
