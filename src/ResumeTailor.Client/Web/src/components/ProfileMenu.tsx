import { useAuth0 } from "@auth0/auth0-react";
import { useAccount } from "../contexts/AccountContext";
import { useLibraryHeader } from "../hooks/useLibraryHeader";

const ProfileMenu = () => {
  const { account } = useAccount();
  const { data: libraryHeader } = useLibraryHeader();
  const { user, logout } = useAuth0();

  if (!account) return null;

  const handleLogout = () => {
    logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  };

  const displayName = libraryHeader?.displayName || user?.name || "My Account";

  const email = libraryHeader?.email || user?.email;

  const primaryTitle = libraryHeader?.titles.find(
    (title) => title.isPrimary,
  )?.value;

  const location = libraryHeader?.location;

  return (
    <div
      className="
        fixed top-1/2 left-1/2
        -translate-x-1/2 -translate-y-1/2
        z-[400]
        w-80 max-w-[calc(100vw-2rem)]

        lg:absolute lg:top-full lg:right-0 lg:left-auto
        lg:translate-x-0 lg:translate-y-0 lg:mt-2

        overflow-hidden
        rounded-xl
        border border-gray-200
        bg-white
        shadow-lg
      "
    >
      <div className="p-4">
        <div className="flex flex-col gap-2">
          <div className="min-w-0">
            <p className="truncate font-bold text-gray-900">{displayName}</p>

            {primaryTitle && (
              <p className="truncate text-sm font-semibold text-gray-900">
                {primaryTitle}
              </p>
            )}

            {email && <p className="truncate text-sm text-gray-600">{email}</p>}

            {location && <p className="text-sm text-gray-600">{location}</p>}
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold">
              Available Credits:{" "}
              <span className="font-bold text-gray-600">
                {account.creditWallet?.availableCredits ?? 0}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 py-2">
        <button
          type="button"
          className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
          onClick={handleLogout}
        >
          Sign out
        </button>
      </div>
    </div>
  );
};

export default ProfileMenu;
