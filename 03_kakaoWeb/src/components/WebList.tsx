
import type { Web } from '../types/Web';
import WebItem from './WebItem';

interface WebListProps {
  webs: Web[];
}

export default function WebList({webs}:WebListProps) {
  return (
    <div>WebList
      {webs.map((web) => (
        <WebItem key={web.url} web={web} />
      ))}
    </div>
  )
}
