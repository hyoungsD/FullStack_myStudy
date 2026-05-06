import { useRef } from 'react'


interface SearchBarProps {
  onChangeQuery: (q:string) => void;
}

export default function SearchBar({onChangeQuery}:SearchBarProps) {

  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchClick = () => {
    // input의 value를 onChanquery에 넣어준다
    if(!inputRef.current) return;
    onChangeQuery(inputRef.current.value);
  } 
 
  return (
    <div className='search-bar'>
      <input 
        type="text" 
        placeholder='검색어를 입력하세요' 
        ref={inputRef} 
      />
      <button onClick={handleSearchClick}>검색</button>
    </div>
  )
}
