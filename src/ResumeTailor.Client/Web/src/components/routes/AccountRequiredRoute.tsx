import { Navigate, Outlet } from "react-router-dom";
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
        delayedMessage="Still connecting to yor account"
      />
    );
  }

  if (accountError) {
    return (
      <div>
        <p>Failed to load account: {accountError}</p>

        <button type="button" onClick={() => void refreshAccount()}>
          Retry
        </button>

        <button type="button" onClick={() => void loginWithRedirect()}>
          Reconnect
        </button>
      </div>
    );
  }

  if (isLoadingAccount || account === undefined) {
    return <Loading message="Loading your account" />;
  }

  if (account === null) {
    return <Navigate to="/account/setup" replace />;
  }

  return <Outlet />;
};

export default AccountRequiredRoute;
