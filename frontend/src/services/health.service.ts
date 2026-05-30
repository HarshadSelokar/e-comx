import { apiClient } from "@/lib/api-client";

export type ApiHealthResponse = {
  success: boolean;
  message: string;
  data: {
    status: string;
    services: Record<string, unknown>;
  };
};

export async function fetchHealth() {
  const response = await apiClient.get<ApiHealthResponse>("/health");
  return response.data;
}
