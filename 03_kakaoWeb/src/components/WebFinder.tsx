import { useState } from 'react'
import WebContext from '../contexts/WebContext'
import type { Web } from '../types/Web'
import SearchArea from './SearchArea';

export default function WebFinder() {
  const [selected, setSelected] = useState<Web | null>(null);

  const selectWeb = (web: Web) => {
    setSelected(web);
  }

  return (
    <>
      <WebContext.Provider value={{selectWeb}}>
        <SearchArea />
      </WebContext.Provider>
    </>
  )
}
