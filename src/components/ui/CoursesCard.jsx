import { FaStar } from "react-icons/fa6";
import { LuAlarmClockMinus } from "react-icons/lu";
import { FaBookOpen } from "react-icons/fa";


const CoursesCard = ({ course }) => {
  const {
    img,
    title,
    description,
    price,
    discount,
    rating,
    department,
    sales,
    duration,
    lessons
  } = course;

  return (
    <div className="rounded-md shadow">
      <div className="relative">
        <img className="rounded-md" src={img} alt={title} />
        <span className="bg-[#e74040] absolute font-semibold left-2 top-2 text-sm text-white px-2 py-1 rounded">
          sale
        </span>
      </div>
      <div className="content p-2">
        <div className="flex mt-1 justify-between items-center">
          <h2 className="text-sky-500 ">{department}</h2>
          <span className="text-white p- rounded-2xl flex gap-2 items-center px-2 py-0.5 bg-[#252842]">
            <FaStar className="text-orange-400" />
            {rating}
          </span>
        </div>
        <h3 className="text-md font-semibold text-[#252842]">{title}</h3>
        <p className="text-[#737373] text-sm my-1">{description}</p>
        <h5 className="text-[#737373]">{sales}</h5>
        <div className="flex items-center gap-3">
          <del>{price}</del>
          <span className="text-[#2DC071]">{discount}</span>
        </div>
        <h5 className="flex items-center gap-2 text-sm">
          <LuAlarmClockMinus />
          {duration}
        </h5>
        <h5 className="flex items-center gap-2 text-sm">
          <FaBookOpen />
          {lessons}
        </h5>

        <a
          className="border text-sm mt-2 inline-block border-[#65bdf0] rounded-2xl px-3 py-1.5"
          href="#"
        >
          Learn More
        </a>
      </div>
    </div>
  );
};

export default CoursesCard;
