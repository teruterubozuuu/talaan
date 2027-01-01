import { NextResponse } from "next/server";

export interface ApiResponse<T = null> {
  success: boolean;
  message: string;
  data?: T;
  error?: unknown;
}

export const ApiResponseHelper = {
  // 200 OK
  success<T>(data: T, message = "Success", status = 200) {
    return NextResponse.json<ApiResponse<T>>(
      { success: true, message, data },
      { status }
    );
  },

  // 201 Created
  created<T>(data: T, message = "Resource created") {
    return this.success(data, message, 201);
  },

  // Generic Error Builder
  error(message = "Something went wrong", status = 500, error?: unknown) {
    return NextResponse.json<ApiResponse>(
      { success: false, message, ...(error ? { error } : {}) },
      { status }
    );
  },

  // 400 Bad Request (useful for validation errors)
  badRequest(message = "Bad request", error?: unknown) {
    return this.error(message, 400, error);
  },

  // 401 Unauthorized
  unauthorized(message = "Unauthorized") {
    return this.error(message, 401);
  },

  // 403 Forbidden
  forbidden(message = "Forbidden") {
    return this.error(message, 403);
  },

  // 404 Not Found
  notFound(message = "Resource not found") {
    return this.error(message, 404);
  },
};