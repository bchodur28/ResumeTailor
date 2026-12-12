import type { LibraryHeaderRequest } from "./contracts/library/LibraryHeaderRequest";
import type { LibraryHeaderResponse } from "./contracts/library/LibraryHeaderResponse";
import { apiFetch } from "./apiClient";
import type { GenerateLibrarySkillsRequest } from "./contracts/accounts/GeneratedLibrarySkillsRequest";

const BASE_URL = "/api/header";

export const getLibraryHeaderAsync = async (
  token: string,
): Promise<LibraryHeaderResponse | null> => {
  const response = await apiFetch(BASE_URL, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to retrieve library header");
  }

  return response.json();
};

export const createLibraryHeaderAsync = async (
  request: LibraryHeaderRequest,
  token: string,
): Promise<void> => {
  const response = await apiFetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to create library header");
  }
};

export const updateLibraryHeaderAsync = async (
  request: LibraryHeaderRequest,
  token: string,
): Promise<void> => {
  const response = await apiFetch(BASE_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to update library header");
  }
};

export const generateSkillsWithCategoriesAsync = async (
  request: GenerateLibrarySkillsRequest,
  token: string,
): Promise<void> => {
  const response = await apiFetch(
    `${BASE_URL}/generate-skills-with-categories`,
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
    throw new Error("Failed to generate skills with categories");
  }
};
