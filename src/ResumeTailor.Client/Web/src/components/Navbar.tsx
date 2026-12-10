import { useAuth0 } from "@auth0/auth0-react";
import {
  Book,
  CardList,
  Lightbulb,
  List,
  Openai,
  PersonCircle,
  X,
} from "react-bootstrap-icons";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import ProfileMenu from "./ProfileMenu";
import { useAccount } from "../contexts/AccountContext";
import Button from "./ui/buttons/Button";

const appNavItems = [
  { to: "/app/generate", label: "Generate", Icon: Openai },
  { to: "/app", label: "Tracker", Icon: CardList },
  { to: "/app/library", label: "Library", Icon: Book },
];

const publicNavItems = [{ to: "/help", label: "Help", Icon: Lightbulb }];

const navItems = [...appNavItems, ...publicNavItems];

const Navbar = () => {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
  const { account, isLoadingAccount, accountError, refreshAccount } =
    useAccount();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Account setup must be completed before showing app navigation.
  const showAppNav = isAuthenticated && !!account;

  const showPublicNav = !isLoading && !isAuthenticated;

  const showAccountSetup =
    isAuthenticated && !isLoadingAccount && !accountError && account === null;

  const showAccountError =
    isAuthenticated && !isLoadingAccount && !!accountError && !account;

  const showAccountLoading =
    isAuthenticated &&
    !accountError &&
    (isLoadingAccount || account === undefined);

  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    `nav-btn ${isActive ? "nav-btn--active" : ""}`;

  const handleLogin = (signup = false) => {
    loginWithRedirect({
      appState: { returnTo: "/app" },
      ...(signup && {
        authorizationParams: {
          screen_hint: "signup",
        },
      }),
    });
  };

  return (
    <header className="bg-white flex items-end box-shadow sticky top-0 z-500">
      <div className="flex items-end h-15 justify-between mx-auto px-4 lg:px-0 w-10/12 max-[1800px]:w-11/12">
        <Link to="/" className="flex flex-col self-center">
          <span className="primary-color-200 text-3xl font-bold leading-none">
            Li<span className="text-gray-500">Ex</span>
          </span>

          <span className="text-xs font-medium text-slate-500 tracking-wide">
            Library of Experience
          </span>
        </Link>

        {!isLoading && (
          <>
            {showAppNav ? (
              <>
                {/* Desktop navigation */}
                <nav className="hidden lg:flex relative gap-4 h-full">
                  {navItems.map(({ to, label, Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={to === "/app"}
                      className={getNavClass}
                    >
                      <Icon size={24} />
                      {label}
                    </NavLink>
                  ))}

                  <button
                    type="button"
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="profile-btn self-center"
                  >
                    <PersonCircle size={24} />
                    Me
                  </button>

                  {isProfileOpen && <ProfileMenu />}
                </nav>

                {/* Mobile toggle */}
                <button
                  type="button"
                  className="lg:hidden p-2 rounded-lg hover:bg-gray-100 self-center"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="mobile-navigation"
                >
                  {isMobileMenuOpen ? <X size={26} /> : <List size={26} />}
                </button>
              </>
            ) : showAccountLoading ? (
              <span className="text-sm text-gray-500">Loading account...</span>
            ) : showAccountError ? (
              <Button
                label="Retry Connection"
                onClick={() => refreshAccount()}
              />
            ) : showAccountSetup ? (
              <NavLink to="/account/setup" className="nav-btn">
                Complete Setup
              </NavLink>
            ) : showPublicNav ? (
              <>
                {/* Desktop public navigation */}
                <nav className="hidden lg:flex items-end gap-4 h-full">
                  {publicNavItems.map(({ to, label, Icon }) => (
                    <NavLink key={to} to={to} className={getNavClass}>
                      <Icon size={24} />
                      {label}
                    </NavLink>
                  ))}

                  <div className="flex gap-2 self-center">
                    <Button label="Log In" onClick={() => handleLogin()} />
                    <Button label="Sign Up" onClick={() => handleLogin(true)} />
                  </div>
                </nav>

                {/* Mobile public navigation */}
                <div className="flex lg:hidden items-center gap-2 self-center">
                  <Button label="Sign Up" onClick={() => handleLogin(true)} />

                  <button
                    type="button"
                    className="p-2 rounded-lg hover:bg-gray-100"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-navigation"
                  >
                    {isMobileMenuOpen ? <X size={26} /> : <List size={26} />}
                  </button>
                </div>
              </>
            ) : null}
          </>
        )}
      </div>

      {/* Mobile navigation */}
      {(showAppNav || showPublicNav) && isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden absolute top-full left-0 w-full
            bg-white border-t border-gray-200
            shadow-xl rounded-b-xl p-3 z-50"
        >
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2">
            Navigation
          </p>

          {(showAppNav ? navItems : publicNavItems).map(
            ({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/app"}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg
                text-sm font-medium transition-colors
                ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-100"
                }`
                }
              >
                <Icon size={20} />
                {label}
              </NavLink>
            ),
          )}

          <div className="border-t border-gray-200 mt-2 pt-2">
            {showAppNav ? (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsProfileOpen(true);
                }}
                className="profile-btn self-center"
              >
                <PersonCircle size={24} />
                Me
              </button>
            ) : (
              <Button
                label="Log In"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleLogin();
                }}
              />
            )}
          </div>
        </nav>
      )}

      {/* Mobile profile menu */}
      {showAppNav && isProfileOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setIsProfileOpen(false)}
          />

          <ProfileMenu />
        </div>
      )}
    </header>
  );
};

export default Navbar;
