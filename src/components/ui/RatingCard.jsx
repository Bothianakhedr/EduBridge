
const RatingCard = ({person}) => {
    const {stars , img , name , job ,description} = person
  return (
    <div className="md:text-center ">
    <span className="text-yellow-400 text-xl  mb-2 inline-block">{stars}</span>
    <p className="text-sm text-gray-600  line-clamp-4">{description}</p>
    <div className="flex items-center  gap-3 mt-4 md:justify-center">
        <img className="w-10 h-10 rounded-full object-cover " src={img} alt={name} />
        <div>
            <h5 className="text-sm font-semibold text-sky-500 ">{name}</h5>
            <h5 className="text-[13px]  ">{job}</h5>
        </div>
    </div>

    </div>
  )
}

export default RatingCard