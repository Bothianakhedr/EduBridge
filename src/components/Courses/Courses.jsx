import { coursesData } from "../../data";
import CoursesCard from "../ui/CoursesCard";
import SectionHeader from "../ui/SectionHeader";

const Courses = () => {
  return (
    <section className="mt-10  py-8 px-25">
      <div className="container mx-auto">
        <SectionHeader
          mainText="Practice Advice"
          title="Make Online Education acessible"
          description="Education is the process of acquiring knowledge, skills, and values, serving as a powerful tool for individual growth and societal progress. It enhances personal development by teaching critical thinking and problem-solving, while also empowering individuals to become more engaged and productive members of their communities."
        />
        <div className="courses-container my-12 md:grid md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {coursesData.map((course) => (
            <CoursesCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
