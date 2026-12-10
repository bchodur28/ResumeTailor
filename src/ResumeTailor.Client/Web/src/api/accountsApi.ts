import { apiFetch } from "./apiClient";
import type { AccountRequest } from "./contracts/accounts/AccountRequest";
import type { AccountResponse } from "./contracts/accounts/AccountResponse";
import type { GenerateLibrarySkillsRequest } from "./contracts/accounts/GeneratedLibrarySkillsRequest";

export const createAccount = async (request: AccountRequest, token: string) => {
  const response = await apiFetch("/api/accounts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.text();

    console.error("Status:", response.status);
    console.error("Backend response:", error);

    throw new Error("Failed to create account");
  }

  return response.json();
};

export const getAccount = async (
  token: string,
): Promise<AccountResponse | null> => {
  const response = await apiFetch("/api/accounts/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to load account.");
  }

  return await response.json();
};

export const updateAccountAsync = async (
  request: AccountRequest,
  token: string,
) => {
  const response = await apiFetch("/api/accounts/me", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to update account");
  }
};

export const generateSkillsWithCategories = async (
  request: GenerateLibrarySkillsRequest,
  token: string,
): Promise<void> => {
  const response = await apiFetch(
    "/api/accounts/me/generate-skills-with-categories",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(request),
    },
  );

  if (!response.ok) {
    const problem = await response.json().catch(() => null);

    throw new Error(
      problem?.detail ?? "Failed to generate skills and categories.",
    );
  }
};
