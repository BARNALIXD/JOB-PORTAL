import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Common
      "common.loading": "Loading...",
      "common.error": "An error occurred",
      "common.save": "Save",
      "common.cancel": "Cancel",
      "common.delete": "Delete",
      "common.edit": "Edit",
      "common.search": "Search",
      "common.filter": "Filter",
      "common.apply": "Apply",
      "common.back": "Back",
      "common.next": "Next",
      "common.submit": "Submit",

      // Navigation
      "nav.home": "Home",
      "nav.jobs": "Jobs",
      "nav.companies": "Companies",
      "nav.dashboard": "Dashboard",
      "nav.profile": "Profile",
      "nav.logout": "Logout",
      "nav.login": "Login",
      "nav.register": "Register",

      // Auth
      "auth.login": "Login to your account",
      "auth.register": "Create an account",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.firstName": "First Name",
      "auth.lastName": "Last Name",
      "auth.role": "I am a",
      "auth.jobseeker": "Job Seeker",
      "auth.recruiter": "Recruiter",

      // Jobs
      "jobs.title": "Find Your Dream Job",
      "jobs.searchPlaceholder": "Job title, keywords, or company",
      "jobs.location": "Location",
      "jobs.category": "Category",
      "jobs.jobType": "Job Type",
      "jobs.experienceLevel": "Experience Level",
      "jobs.apply": "Apply Now",
      "jobs.save": "Save Job",
      "jobs.share": "Share",
      "jobs.description": "Job Description",
      "jobs.requirements": "Requirements",
      "jobs.responsibilities": "Responsibilities",
      "jobs.benefits": "Benefits",

      // Applications
      "applications.title": "My Applications",
      "applications.status": "Status",
      "applications.applied": "Applied",
      "applications.pending": "Pending",
      "applications.reviewing": "Reviewing",
      "applications.shortlisted": "Shortlisted",
      "applications.interview": "Interview",
      "applications.offered": "Offered",
      "applications.rejected": "Rejected",

      // Dashboard
      "dashboard.overview": "Overview",
      "dashboard.analytics": "Analytics",
      "dashboard.jobs": "Jobs",
      "dashboard.applications": "Applications",
      "dashboard.candidates": "Candidates",
      "dashboard.settings": "Settings"
    }
  },
  es: {
    translation: {
      // Spanish translations
      "common.loading": "Cargando...",
      "common.error": "Ocurrió un error",
      "common.save": "Guardar",
      "common.cancel": "Cancelar",
      "common.delete": "Eliminar",
      "common.edit": "Editar",
      "common.search": "Buscar",
      "common.filter": "Filtrar",
      "common.apply": "Aplicar",
      "common.back": "Atrás",
      "common.next": "Siguiente",
      "common.submit": "Enviar",

      "nav.home": "Inicio",
      "nav.jobs": "Empleos",
      "nav.companies": "Empresas",
      "nav.dashboard": "Panel",
      "nav.profile": "Perfil",
      "nav.logout": "Cerrar sesión",
      "nav.login": "Iniciar sesión",
      "nav.register": "Registrarse",

      "auth.login": "Inicia sesión en tu cuenta",
      "auth.register": "Crea una cuenta",
      "auth.email": "Correo electrónico",
      "auth.password": "Contraseña",
      "auth.firstName": "Nombre",
      "auth.lastName": "Apellido",
      "auth.role": "Soy un",
      "auth.jobseeker": "Buscador de empleo",
      "auth.recruiter": "Reclutador",

      "jobs.title": "Encuentra el trabajo de tus sueños",
      "jobs.searchPlaceholder": "Título del trabajo, palabras clave o empresa",
      "jobs.location": "Ubicación",
      "jobs.category": "Categoría",
      "jobs.jobType": "Tipo de empleo",
      "jobs.experienceLevel": "Nivel de experiencia",
      "jobs.apply": "Aplicar ahora",
      "jobs.save": "Guardar empleo",
      "jobs.share": "Compartir",
      "jobs.description": "Descripción del empleo",
      "jobs.requirements": "Requisitos",
      "jobs.responsibilities": "Responsabilidades",
      "jobs.benefits": "Beneficios"
    }
  },
  fr: {
    translation: {
      // French translations
      "common.loading": "Chargement...",
      "common.error": "Une erreur s'est produite",
      "common.save": "Enregistrer",
      "common.cancel": "Annuler",
      "common.delete": "Supprimer",
      "common.edit": "Modifier",
      "common.search": "Rechercher",
      "common.filter": "Filtrer",
      "common.apply": "Appliquer",
      "common.back": "Retour",
      "common.next": "Suivant",
      "common.submit": "Soumettre",

      "nav.home": "Accueil",
      "nav.jobs": "Emplois",
      "nav.companies": "Entreprises",
      "nav.dashboard": "Tableau de bord",
      "nav.profile": "Profil",
      "nav.logout": "Déconnexion",
      "nav.login": "Connexion",
      "nav.register": "S'inscrire",

      "jobs.title": "Trouvez l'emploi de vos rêves",
      "jobs.searchPlaceholder": "Titre du poste, mots-clés ou entreprise",
      "jobs.apply": "Postuler maintenant"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
