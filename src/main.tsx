import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './routes';
import './index.css';
import './refined.css';
import './compact.css';
import './builder.css';
import './landing.css';

export const createRoot = ViteReactSSG({ routes });
