const LoadingBlock = () => {
  return (
    <div
      className="w-full border border-gray-300 p-3 rounded-lg flex flex-col gap-3"
      aria-hidden="true"
    >
      <div className="flex justify-between items-center">
        <div className="skeleton h-5 w-2/5" />
        <div className="skeleton h-4 w-1/5" />
      </div>

      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-2 w-1/2">
          <div className="skeleton h-3 w-3/4" />
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-4/5" />
        </div>

        <div className="skeleton h-9 w-9 rounded-lg" />
      </div>
    </div>
  );
};

export default LoadingBlock;
