const Loading = () => {
  return (
    <div className="fixed inset-0 grid place-items-center">
      <div className="-translate-y-8 flex flex-col items-center justify-center">
        <span className="loader mr-6 mb-20"></span>
        <h1 className="text-3xl primary-color-dark font-semibold">
          Loading<span className="loading-dots">...</span>
        </h1>
        <span className="text-sm text-gray-500 font-semibold">
          Loader by{" "}
          <a
            className="text-sky-500"
            href="https://cssloaders.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            cssloaders
          </a>
        </span>
      </div>
    </div>
  );
};

export default Loading;
