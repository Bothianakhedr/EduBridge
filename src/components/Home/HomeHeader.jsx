const HomeHeader = () => {
  return (
    <div className="my-10">
      <div className="container mx-auto text-center">
        <span className="text-[#e74040] font-semibold ">Join Us</span>
      <h1 className="text-4xl font-semibold my-2 text-[#ffDCD1] max-w-[300px] mx-auto ">Best Learning Opportunities</h1>
      <p className="max-w-[700px] mx-auto leading-6">
        Education is the process of acquiring knowledge, skills, and values,
        serving as a powerful tool for individual growth and societal progress
      </p>
      <div className=" mt-5 space-x-3">
        <a className="bg-[#e74040] text-[14px] rounded-md px-4 py-2 text-white" href="#">Get Quote Now</a>
      <a className="rounded-md px-4 py-2 text-[14px] border border-[#e74040] text-[#e74040] " href="#">Learn More</a>
      </div>
      </div>
    </div>
  );
};

export default HomeHeader;
