import {
  createContext,
  useCallback,
  useContext,
  useState,
  useEffect,
  type PropsWithChildren,
} from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { getAccount } from "../api/accountsApi";
import type { AccountResponse } from "../api/contracts/accounts/AccountResponse";

type AccountContextType = {
  account: AccountResponse | null | undefined;
  isLoadingAccount: boolean;
  accountError: string | null;
  refreshAccount: () => Promise<void>;
};

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider = ({ children }: PropsWithChildren) => {
  const {
    isAuthenticated,
    isLoading: isLoadingAuth0,
    getAccessTokenSilently,
  } = useAuth0();

  const [account, setAccount] = useState<AccountResponse | null | undefined>(
    undefined,
  );
  const [isLoadingAccount, setIsLoadingAccount] = useState<boolean>(true);
  const [accountError, setAccountError] = useState<string | null>(null);

  const loadAccount = useCallback(async () => {
    if (isLoadingAuth0) {
      setIsLoadingAccount(true);
      setAccountError(null);
      return;
    }

    if (!isAuthenticated) {
      setAccount(undefined);
      setAccountError(null);
      setIsLoadingAccount(false);
      return;
    }

    setIsLoadingAccount(true);
    setAccountError(null);

    try {
      const token = await getAccessTokenSilently();

      const loadedAccount = await getAccount(token);

      setAccount(loadedAccount);
    } catch (error) {
      setAccountError(
        error instanceof Error ? error.message : "Unable to load account",
      );
    } finally {
      setIsLoadingAccount(false);
    }
  }, [isAuthenticated, isLoadingAuth0, getAccessTokenSilently]);

  useEffect(() => {
    loadAccount();
  }, [loadAccount]);

  return (
    <AccountContext.Provider
      value={{
        account,
        isLoadingAccount,
        accountError,
        refreshAccount: loadAccount,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export const useAccount = () => {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error("useAccount must be used within an AccountProvider");
  }
  return context;
};
