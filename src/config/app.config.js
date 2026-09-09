export const APP_CONFIG={name:'DataPilot AI',tagline:'Autonomous analysis from raw data to decisions',emoji:'🧭',icon:'ChartNoAxesCombined',defaultTheme:'system',defaultLoginRoute:'/login'};
export const AUTH_PROFILES=[
  {
    key: 'admin',
    name: 'Admin_c',
    profileSlug: "|ypQY8mpmm8LI914gtjcdsm7VRJf/tIjMPYec43OuBII=",
    redirectAfterAuth: '/analyze',
    authPage: {
      loginTitle: 'Admin Sign In',
      signupTitle: 'Create Admin Account',
      loginDescription: null,
      signupDescription: null,
    },
    altLinksLeadIn: 'Go to the right portal',
    altLinks: [

    ],
    reportsTo: null,
    hasSignup: false,
  }
];
export const GENERIC_AUTH={loginTitle:'Welcome back',signupTitle:'Create account',loginDescription:null,signupDescription:null,redirectAfterAuth:'/dashboard'};
