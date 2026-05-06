import { useState } from 'react'
import useFetch from '../hooks/useFetch';
import type { Web } from '../types/Web';

import SearchBar from './SearchBar';
import WebList from './WebList';
import Pagination from './Pagination';

export default function SearchArea() {
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);

  const url = 'https://dapi.kakao.com/v2/search/web';
  const apiKey = 'KakaoAK c54da258000ec8e37bc74417349d8d62';
  const {documents, isEnd} = useFetch<Web>(query, page, url, apiKey);
  
  // query 전달 함수: SearchBar에서 사용
  const onChangeQuery = (q:string) => {
    setQuery(q);
    setPage(1);
  }

  // page 전달 함수: Pagination에서 사용
  const onClickPrev = () => {
    setPage((p) => p - 1 );
  }
  const onClickNext = () => {
    setPage((p) => p + 1);
  }

  return (
    <div className='search-area'>
      <SearchBar onChangeQuery={onChangeQuery} />
      <WebList webs={documents} />
      <Pagination page={page} handlePrev={onClickPrev} handleNext={onClickNext} isEnd={isEnd} />
    </div>
  )
}
