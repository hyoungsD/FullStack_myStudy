import { useContext } from 'react';
import type { Web } from '../types/Web';
import WebContext from '../contexts/WebContext';


interface WebItemProps {
  web: Web;
}

export default function WebItem({web}:WebItemProps) {
  const context = useContext(WebContext);
  if(!context) throw new Error('Context가 없습니다');


  return (
    <div className='web-item'>
      <div className='book-info'>
        <h3>{web.title}</h3>
        <p>{web.contents}</p>
        <p>{web.datetime}</p>
        <a href={web.url} target='_blank'>{web.url}</a>
      </div>
    </div>
  )


}
