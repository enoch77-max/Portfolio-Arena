import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './routes';
import './index.css';
import './refined.css';

export const createRoot = ViteReactSSG({ routes });
