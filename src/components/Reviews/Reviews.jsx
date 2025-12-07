import { ratingData } from "../../data";
import RatingCard from "../ui/RatingCard";
import SectionHeader from "../ui/SectionHeader";

const Reviews = () => {
  return (
    <section className="mt-10   px-25">
      <div className="container mx-auto">
        <SectionHeader
          mainText="Practice Advice"
          description="It is important to synthesize the contents and significance of the work you review, but the main purpose of a review is to evaluate, critically analyze, or comment on the text. Keep your summary of the work brief, and make specific references to its message and evidence in your assessment of the work."
          title="Each And Every Client Is Important"
        />
         <div className="courses-container my-12 md:grid md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                  {ratingData.map((person) => (
                    <RatingCard key={person.id} person={person} />
                  ))}
                </div>
      </div>
    </section>
  );
};

export default Reviews;
