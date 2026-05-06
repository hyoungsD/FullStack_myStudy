import { createContext } from 'react'
import type { Web } from '../types/Web'

type WebContextType = {
  selectWeb : (web:Web) => void; 
}

const WebContext = createContext<WebContextType | null>(null);

WebContext.displayName = 'WebContext';

export default WebContext