import { cardData } from "../../data"
import Card from "../ui/Card"

const HomeCards = () => {
  return (
    <div className="container px-18 mx-auto mt-13 md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
    {cardData.map((cardItem)=>{
        return <Card key={cardItem.id}  cardItem={cardItem} />
    })}
    </div>
  )
}

export default HomeCards