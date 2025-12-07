const JoinUs = () => {
  return (
    <section className="mt-10 bg-[#252842] py-12">
      <div className="text-center px-4">
        <span className="text-sky-500 font-semibold text-[15px]">
          Practice Advice
        </span>

        <h2 className="text-2xl mt-1 font-bold text-white">Join Us</h2>

        <p className="text-sm md:max-w-xl md:mx-auto mt-2 text-white">
          It is important to synthesize the contents and significance of the work you review,
          but the main purpose of a review is to evaluate, critically analyze, or comment on
          the text. Keep your summary of the work brief, and make specific references to its
          message and evidence in your assessment of the work.
        </p>

        <form className="mt-4 flex mx-auto max-w-[500px]">
          <input
            className="flex-1 bg-white p-2 rounded-l outline-none"
            type="email"
            name="email"
            placeholder="Enter your email"
            aria-label="Email address"
          />

          <button
            className="text-white bg-sky-600 text-sm px-4 rounded-r hover:bg-sky-700 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default JoinUs;
