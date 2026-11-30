import Loading from "../../components/ui/feedback/Loading";
import { useAccount } from "../../contexts/AccountContext";
import ResumeTracking from "./components/ResumeTracking";

const ResumeTrackingPage = () => {
  const { account, isLoadingAccount } = useAccount();

  if (account == null) {
    return <div>No Account</div>;
  }

  if (isLoadingAccount) {
    return <Loading />;
  }

  return <ResumeTracking accountId={account.id} />;
};

export default ResumeTrackingPage;
