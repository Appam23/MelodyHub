import Home from './pages/Home.svelte';
import CoursesPage from './pages/CoursesPage.svelte';
import CourseDetails from './pages/CourseDetails.svelte';
import About from './pages/About.svelte';
import Contact from './pages/Contact.svelte';
import Login from './pages/Login.svelte';
import Register from './pages/Register.svelte';
import NotFound from './pages/NotFound.svelte';
import Dashboard from './pages/Dashboard.svelte';

const routes = {
  '/': Login,
  '/home': Home,

  '/courses': CoursesPage,
  '/courses/:slug': CourseDetails,
  '/about': About,
  '/contact': Contact,
  '/login': Login,
  '/register': Register,
  '/dashboard': Dashboard,
  '*': NotFound
};

export default routes;