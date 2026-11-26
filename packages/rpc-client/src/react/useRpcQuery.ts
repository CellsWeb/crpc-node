import { useCallback, useEffect, useRef, useState } from "react";
import { useRpcClient } from "./context";
import { RpcError } from "../errors";
import { queryKey } from "./query-key";
import type { RpcRequestOptions } from "../types";

export interface UseRpcQueryOptions<TData = unknown, TVariables = unknown>
  extends RpcRequestOptions<TVariables> {
  enabled?: boolean;
  onSuccess?: (data: TData) => void;
  onError?: (error: unknown) => void;
}

export function useRpcQuery<TData = unknown, TVariables = unknown>(
  options: UseRpcQueryOptions<TData, TVariables>,
) {
  const client = useRpcClient();

  const {
    namespace,
    functionName,
    data,
    headers,
    multipart,
    timeoutMs,
    signal,
    enabled = true,
    onSuccess,
    onError,
  } = options;

  const serializedData = queryKey(data);
  const serializedHeaders = queryKey(headers);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<unknown>(null);
  const [result, setResult] = useState<TData | undefined>(undefined);

  const queryIdRef = useRef(0);
  const mounted = useRef(false);
  const controllers = useRef(new Set<AbortController>());
  const latest = useRef({ data, headers, onSuccess, onError });
  // Only committed props become visible to in-flight completions. Callback
  // identity is not a query dependency, including during concurrent rendering.
  useEffect(() => { latest.current = { data, headers, onSuccess, onError }; });
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false; ++queryIdRef.current;
      for (const controller of controllers.current) controller.abort();
      controllers.current.clear();
    };
  }, []);

  const execute = useCallback(
    async (
      overrideData?: TVariables,
      overrideHeaders?: Record<string, string>,
      overrideSignal?: AbortSignal,
    ) => {
      if (!mounted.current) throw new RpcError({ code: "aborted", message: "RPC query is unmounted" });
      const queryId = ++queryIdRef.current;
      const controller = new AbortController();
      controllers.current.add(controller);
      const source = overrideSignal ?? signal;
      const abort = () => controller.abort();
      if (source?.aborted) abort(); else source?.addEventListener("abort", abort, { once: true });
      setLoading(true);
      setError(null);
      try {
        const res = await client.request<TData, TVariables>({
          namespace,
          functionName,
          data: overrideData === undefined ? latest.current.data : overrideData,
          headers: overrideHeaders ? { ...latest.current.headers, ...overrideHeaders } : latest.current.headers,
          multipart,
          timeoutMs,
          signal: controller.signal,
        });

        // Prevent race condition: ignore stale response if a newer query dispatched
        if (mounted.current && queryId === queryIdRef.current) {
          setResult(res);
          latest.current.onSuccess?.(res);
        }
        return res;
      } catch (err: unknown) {
        if (mounted.current && queryId === queryIdRef.current) {
          setError(err);
          latest.current.onError?.(err);
        }
        throw err;
      } finally {
        source?.removeEventListener("abort", abort);
        controllers.current.delete(controller);
        if (mounted.current && queryId === queryIdRef.current) {
          setLoading(false);
        }
      }
    },
    [client, namespace, functionName, serializedData, serializedHeaders, multipart, timeoutMs, signal],
  );

  useEffect(() => {
    if (!enabled) return;

    const abortController = new AbortController();
    const abort = () => abortController.abort();
    if (signal?.aborted) abort(); else signal?.addEventListener("abort", abort, { once: true });
    const detachSource = () => signal?.removeEventListener("abort", abort);
    void execute(undefined, undefined, abortController.signal).then(detachSource, detachSource);
    const automaticQueryId = queryIdRef.current;

    return () => {
      // Retire only this automatic invocation, not a newer manual refetch.
      if (queryIdRef.current === automaticQueryId) {
        ++queryIdRef.current;
        if (mounted.current) setLoading(false);
      }
      abortController.abort();
      detachSource();
    };
  }, [enabled, namespace, functionName, serializedData, serializedHeaders, execute, signal]);

  return {
    data: result,
    loading,
    error,
    refetch: execute,
  };
}
