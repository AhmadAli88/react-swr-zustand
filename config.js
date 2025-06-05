const ERROR = {
  SYSTEM_ERROR: "System error. Please try again later!",
  UNAUTHORIZED: "You are not authorized to access this resource.",
  TOKEN_EXPIRED: "Your session has expired. Please login again.",
};

const PATH = {
  NOPAGE: "*",
  SIGN_IN: "/",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  ADMIN_DASHBOARD: "/admin-dashboard",
  USER_DASHBOARD: "/user-dashboard", 
  MANAGER_DASHBOARD: "/manager-dashboard",
  LANDING_PAGE: "/landing-page",
};

const TOASTER_STYLING_VALUES = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
};

const PAGINATION_PAGE_SIZE = 10;

// Role-based access configuration
const ROLE_PERMISSIONS = {
  SUPERADMIN: ['admin', 'manager', 'user'],
  ADMIN: ['manager', 'user'],
  MANAGER: ['user'],
  USER: []
};

export { 
  ERROR, 
  PATH, 
  TOASTER_STYLING_VALUES, 
  PAGINATION_PAGE_SIZE,
  ROLE_PERMISSIONS 
};
