import { AppError, ErrorCode } from "../errors";

export function abortError(signal: AbortSignal): AppError {
  return signal.reason instanceof AppError ? signal.reason : new AppError(ErrorCode.INTERNAL_ERROR, "Request was aborted");
}
