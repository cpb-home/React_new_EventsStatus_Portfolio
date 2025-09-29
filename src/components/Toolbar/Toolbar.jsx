import BtnItem from "../ui/btns/BtnItem"

const Toolbar = ({ categories, selected, onSelectFilter }) => {

  return (
    <div className="btnsCont">
      <BtnItem info={'All'} selected={selected} onSelectFilter={onSelectFilter} />
      { categories && categories.map((item, i) => <BtnItem key={i} info={item} selected={selected} onSelectFilter={onSelectFilter} />)}
    </div>
  )
}

export default Toolbar
