import { Outlet } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { useAccount } from "../../contexts/AccountContext";
import Loading from "../ui/feedback/Loading";

const AccountRequiredRoute = () => {
  const { account, isLoadingAccount, accountError, refreshAccount } =
    useAccount();

  const { loginWithRedirect } = useAuth0();

  if (isLoadingAccount) {
    return (
      <Loading
        message="Loading your account"
        delayedMessage="Still connecting to your account"
      />
    );
  }

  if (accountError) {
    return (
      <div>
        <p>Failed to initialize account: {accountError}</p>

        <button type="button" onClick={() => void refreshAccount()}>
          Retry
        </button>

        <button type="button" onClick={() => void loginWithRedirect()}>
          Reconnect
        </button>
      </div>
    );
  }

  if (!account) {
    return (
      <div>
        <p>Your account could not be initialized.</p>

        <button type="button" onClick={() => void refreshAccount()}>
          Retry
        </button>
      </div>
    );
  }

  return <Outlet />;
};

export default AccountRequiredRoute;
