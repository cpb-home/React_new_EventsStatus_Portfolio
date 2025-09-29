import Card from "./Card"


const ProjectList = ({ filteredData }) => {
  return (
    <div className="cardsCont">
      {filteredData.map((e, i) => <Card key={i} imgSrc={e.img} />)}
    </div>
  )
}

export default ProjectList
