import { useEffect, useState } from "react";

type LoadingProp = {
  message?: string;
  delayedMessage?: string;
  delay?: number;
};

const Loading = ({
  message = "Loading",
  delayedMessage,
  delay = 15000,
}: LoadingProp) => {
  const [isDelayed, setIsDelayed] = useState(false);

  useEffect(() => {
    setIsDelayed(false);

    if (!delayedMessage) return;

    const timeout = setTimeout(() => {
      setIsDelayed(true);
    }, delay);

    return () => clearTimeout(timeout);
  }, [delayedMessage, delay]);

  return (
    <div className="fixed inset-0 grid place-items-center">
      <div className="-translate-y-8 flex flex-col items-center justify-center">
        <span className="loader mr-6 mb-20"></span>
        <h1 className="text-3xl primary-color-dark font-semibold">
          {isDelayed && delayedMessage ? delayedMessage : message}
          <span className="loading-dots">...</span>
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
