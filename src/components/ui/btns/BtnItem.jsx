

const BtnItem = ({ info, selected, onSelectFilter }) => {

  const btnClass = selected.toLowerCase() === info.toLowerCase() ? 'btn active' : 'btn'
  
  return (
    <button className={btnClass} onClick={() => onSelectFilter(info)}>
      {info ? info : 'Без названия'}
    </button>
  )
}

export default BtnItem
