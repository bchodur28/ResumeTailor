import type { CompanyBulletsResponse } from "./contracts/companies/CompanyBulletsResponse.ts";
import type { CompanyRequest } from "./contracts/companies/CompanyRequest.ts";
import type { ProjectRequest } from "./contracts/projects/ProjectRequest.ts";
import type { ProjectResponse } from "./contracts/projects/ProjectResponse.ts";
import type { BulletRequest } from "./contracts/bullets/BulletRequest.ts";
import type { BulletDeleteRequest } from "./contracts/bullets/BulletDeleteRequest.ts";
import type { LibraryExperienceResponse } from "./contracts/library/LibraryExperienceResponse.ts";
import type { CompanyResponse } from "./contracts/companies/CompanyResponse.ts";
import type { LibraryExperienceListItemResponse } from "./contracts/library/LibraryExperienceListItemResponse.ts";

const companyUrl = "/api/experience/me/companies";
const projectUrl = "/api/experience/me/projects";
const bulletUrl = "/api/experience/me/bullets";

// Companies API functions
export const getCompanies = async (
  token: string,
): Promise<CompanyResponse[]> => {
  const response = await apiFetch(companyUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch companies");
  }
  return await response.json();
};

export const createCompanies = async (
  request: CompanyRequest[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(companyUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to create companies");
  }
};

export const updateCompanies = async (
  request: CompanyRequest[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(companyUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to update companies");
  }
};

export const deleteCompanies = async (
  ids: number[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(companyUrl, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(ids),
  });

  if (!response.ok) {
    throw new Error("Failed to delete education");
  }
};

// Projects API functions
export const getProjects = async (
  token: string,
): Promise<ProjectResponse[]> => {
  const response = await apiFetch(projectUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch projects");
  }
  return await response.json();
};

export const createProjects = async (
  request: ProjectRequest[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(projectUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to create projects");
  }
};

export const updateProjects = async (
  request: ProjectRequest[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(projectUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to update projects");
  }
};

export const deleteProjects = async (
  ids: number[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(projectUrl, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(ids),
  });

  if (!response.ok) {
    throw new Error("Failed to delete projects");
  }
};

// Bullets API functions
export const getCompanyBullets = async (
  token: string,
): Promise<CompanyBulletsResponse[]> => {
  const response = await apiFetch(bulletUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch companies with bullets");
  }
  return await response.json();
};

export const createBullets = async (
  request: BulletRequest[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(bulletUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to create bullets");
  }
};

export const updateBullets = async (
  request: BulletRequest[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(bulletUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to update bullets");
  }
};

export const deleteBullets = async (
  request: BulletDeleteRequest[],
  token: string,
): Promise<void> => {
  const response = await apiFetch(bulletUrl, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to delete bullets");
  }
};

// Experience API functions
export const getExperiences = async (
  token: string,
): Promise<LibraryExperienceResponse[]> => {
  const response = await apiFetch("/api/experiences", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch experiences");
  }
  return await response.json();
};

export const getLibraryExperienceListItems = async (
  token: string,
  archived: boolean = false,
): Promise<LibraryExperienceListItemResponse[]> => {
  const response = await apiFetch(
    `/api/experiences/list-items?archived=${archived}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch experience summaries");
  }
  return await response.json();
};

export const getLibraryExperience = async (
  id: number,
  token: string,
): Promise<LibraryExperienceResponse> => {
  const response = await apiFetch(`/api/experiences/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch experience");
  }
  return await response.json();
};

import type { LibraryExperienceRequest } from "./contracts/library/LibraryExperienceRequest";
import { apiFetch } from "./apiClient.ts";

export const createLibraryExperience = async (
  request: LibraryExperienceRequest,
  token: string,
): Promise<number> => {
  const response = await apiFetch("/api/experiences", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to create library experience.");
  }

  return response.json() as Promise<number>;
};

export const updateLibraryExperience = async (
  experienceId: number,
  request: LibraryExperienceRequest,
  token: string,
): Promise<void> => {
  const response = await apiFetch(`/api/experiences/${experienceId}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to update library experience.");
  }
};

export const deleteLibraryExperience = async (
  id: number,
  token: string,
): Promise<void> => {
  const response = await apiFetch(`/api/experiences/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete experience");
  }
};

export const archiveLibraryExperience = async (
  id: number,
  token: string,
): Promise<void> => {
  const response = await apiFetch(`/api/experiences/${id}/archive`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const problem = await response.json();
    throw new Error(problem.detail ?? "Failed to archive experience");
  }
};

export const restoreLibraryExperience = async (
  id: number,
  token: string,
): Promise<void> => {
  const response = await apiFetch(`/api/experiences/${id}/restore`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const problem = await response.json();
    throw new Error(problem.detail ?? "Failed to restore experience");
  }
};
