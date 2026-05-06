
interface NavProps {
  onChangeIndex: (m:'prev' | 'next') => void;
  isPrevDisabled: boolean;
  isNextDisabled: boolean;
}


function Navgation({onChangeIndex, isPrevDisabled, isNextDisabled}:NavProps) {

  return (
    <div className='navagition-wrap'>
      <button onClick={() => onChangeIndex('prev')} disabled={isPrevDisabled}>이전</button>
      <button onClick={() => onChangeIndex('next')} disabled={isNextDisabled}>다음</button>
    </div>
  )
}

export default Navgation;