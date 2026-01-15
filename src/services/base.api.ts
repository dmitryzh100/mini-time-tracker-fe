import { ApiError } from "@common/types";
import { envConfig } from "@common/config";
import { STORAGE_KEYS } from "@common/constants";

export class BaseApi {
  protected baseUrl: string;

  constructor(baseUrl: string = envConfig.apiUrl) {
    this.baseUrl = baseUrl;
  }

  protected getAccessToken(): string | null {
    if (typeof window === "undefined") {
      return null;
    }

    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  }

  protected getAuthHeaders(): HeadersInit {
    const token = this.getAccessToken();

    if (token) {
      return { Authorization: `Bearer ${token}` };
    }

    return {};
  }

  protected async request<T>(
    endpoint: string,
    options: RequestInit = {},
    includeAuth: boolean = true
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const authHeaders = includeAuth ? this.getAuthHeaders() : {};
    const config: RequestInit = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...authHeaders,
        ...options.headers,
      },
    };

    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({
        message: "An unexpected error occurred",
        statusCode: response.status,
      }));

      throw errorData;
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return response.json();
  }

  protected async get<T>(endpoint: string, includeAuth: boolean = true): Promise<T> {
    return this.request<T>(endpoint, { method: "GET" }, includeAuth);
  }

  protected async post<T, D extends object = object>(
    endpoint: string,
    data: D,
    includeAuth: boolean = true
  ): Promise<T> {
    return this.request<T>(
      endpoint,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      includeAuth
    );
  }

  protected async patch<T, D extends object = object>(
    endpoint: string,
    data: D,
    includeAuth: boolean = true
  ): Promise<T> {
    return this.request<T>(
      endpoint,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      },
      includeAuth
    );
  }

  protected async delete<T>(endpoint: string, includeAuth: boolean = true): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" }, includeAuth);
  }

  protected async requestFormData<T>(
    endpoint: string,
    method: "POST" | "PATCH",
    formData: FormData,
    includeAuth: boolean = true
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const authHeaders = includeAuth ? this.getAuthHeaders() : {};

    const response = await fetch(url, {
      method,
      headers: {
        ...authHeaders,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({
        message: "An unexpected error occurred",
        statusCode: response.status,
      }));

      throw errorData;
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return response.json();
  }

  protected async postFormData<T>(
    endpoint: string,
    formData: FormData,
    includeAuth: boolean = true
  ): Promise<T> {
    return this.requestFormData<T>(endpoint, "POST", formData, includeAuth);
  }

  protected async patchFormData<T>(
    endpoint: string,
    formData: FormData,
    includeAuth: boolean = true
  ): Promise<T> {
    return this.requestFormData<T>(endpoint, "PATCH", formData, includeAuth);
  }
}
