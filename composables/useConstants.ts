import { useI18n } from 'vue-i18n';
import { computed } from 'vue';

export const useConstants = () => {
  const { t } = useI18n();

  const NAVIGATION_LINKS = computed(() => [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.aboutUs'), href: '/about-us' },
    { label: t('nav.projects'), href: '/projects' },
    { label: t('nav.team'), href: '/team' },
    { label: t('nav.membership'), href: '/membership' },
    { label: t('nav.contact'), href: '/contact' }
  ]);

  const SOCIAL_LINKS = [
    {
      name: 'Facebook',
      url: '#',
      ariaLabel: 'Facebook'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/tumaini_jipya_e.v?igsh=N2hteDh1aXgxNGky&utm_source=qr',
      ariaLabel: 'Instagram'
    },
    {
      name: 'Twitter',
      url: '#',
      ariaLabel: 'Twitter'
    }
  ];

  const CONTACT_INFO = {
    email: 'info@tumaini-jipya.org',
    address: {
      street: 'Kremerstraße 53',
      city: '47051 Duisburg',
      country: 'Deutschland'
    }
  };

  const ORGANIZATION = {
    name: 'Tumaini Jipya e.V.',
    fullName: 'Tumaini Jipya',
    logoPath: '/images/logo.png',
    // 192px copy for the header and footer (the full logo.png is 1.4 MB)
    logoSmallPath: '/images/logo-192.png',
    register: {
      court: 'Amtsgericht Duisburg',
      number: 'VR 6733'
    },
    taxNumber: '109/5841/1420'
  };

  const DONATION_LINKS = {
    betterplace: 'https://www.betterplace.org/de/projects/189226',
    // TODO: Replace business value with the Verein's PayPal account email
    paypal: 'https://www.paypal.com/donate?business=PAYPAL_EMAIL_PLACEHOLDER&item_name=Tumaini+Jipya+e.V.&currency_code=EUR'
  };

  const BOARD_MEMBERS = {
    chair: 'Jonathan Ndinga',
    viceChair: 'Julius Kadewa',
    treasurer: 'Dorcas Nunes'
  };

  const MISSION_AREAS = computed(() => [
    {
      id: 'humanitarian',
      title: t('mission.humanitarian.title'),
      description: t('mission.humanitarian.description'),
      gradient: 'from-red-500 to-pink-600',
      icon: 'heart'
    },
    {
      id: 'climate',
      title: t('mission.climate.title'),
      description: t('mission.climate.description'),
      gradient: 'from-green-500 to-emerald-600',
      icon: 'globe'
    },
    {
      id: 'education',
      title: t('mission.education.title'),
      description: t('mission.education.description'),
      gradient: 'from-blue-500 to-indigo-600',
      icon: 'education'
    }
  ]);

  return {
    NAVIGATION_LINKS,
    SOCIAL_LINKS,
    CONTACT_INFO,
    ORGANIZATION,
    DONATION_LINKS,
    BOARD_MEMBERS,
    MISSION_AREAS
  };
};
