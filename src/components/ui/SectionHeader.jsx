const SectionHeader = ({ title, description, mainText }) => {
  return (
    <div>
      <span className="text-sky-500 font-semibold text-[15px]">
        {mainText}
      </span>
      <h2 className="text-2xl font-semibold my-1">{title} </h2>
      <p className="text-[14px] mt-1 text-[#737373]">{description}</p>
    </div>
  );
};

export default SectionHeader;
