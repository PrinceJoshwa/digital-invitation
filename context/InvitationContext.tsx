"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { InvitationData, defaultInvitationData } from "@/lib/invitation-data";

const STORAGE_KEY = "invitation-data-v1";
const LAUNCH_KEY = "invitation-launched-v1";

interface InvitationContextValue {
  data: InvitationData;
  hydrated: boolean;
  launched: boolean;
  setLaunched: (v: boolean) => void;
  setData: (data: InvitationData) => void;
  updateData: (patch: Partial<InvitationData>) => void;
  resetData: () => void;
}

const InvitationContext = createContext<InvitationContextValue | null>(null);

function loadFromStorage(): InvitationData {
  if (typeof window === "undefined") return defaultInvitationData;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultInvitationData;
    const parsed = JSON.parse(raw);
    // shallow-merge with defaults so newly added fields never come back undefined
    return { ...defaultInvitationData, ...parsed };
  } catch {
    return defaultInvitationData;
  }
}

/**
 * Root provider — manages the creator's own in-progress draft, backed by
 * localStorage. This is the ONLY provider that persists anything; it has
 * no knowledge of any specific generated invitation.
 */
export function InvitationProvider({ children }: { children: React.ReactNode }) {
  const [data, setDataState] = useState<InvitationData>(defaultInvitationData);
  const [launched, setLaunchedState] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setDataState(loadFromStorage());
    try {
      setLaunchedState(window.localStorage.getItem(LAUNCH_KEY) === "true");
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setDataState({ ...defaultInvitationData, ...JSON.parse(e.newValue) });
        } catch {
          /* ignore malformed payloads */
        }
      }
      if (e.key === LAUNCH_KEY) {
        setLaunchedState(e.newValue === "true");
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setLaunched = useCallback((v: boolean) => {
    setLaunchedState(v);
    try {
      window.localStorage.setItem(LAUNCH_KEY, v ? "true" : "false");
    } catch {
      /* ignore */
    }
  }, []);

  const persist = useCallback((next: InvitationData) => {
    setDataState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage full or unavailable — edits still work for this session */
    }
  }, []);

  const setData = useCallback((next: InvitationData) => persist(next), [persist]);

  const updateData = useCallback((patch: Partial<InvitationData>) => {
    setDataState((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const resetData = useCallback(() => persist(defaultInvitationData), [persist]);

  return (
    <InvitationContext.Provider
      value={{ data, hydrated, launched, setLaunched, setData, updateData, resetData }}
    >
      {children}
    </InvitationContext.Provider>
  );
}

/**
 * Read-only provider for rendering one specific, already-generated
 * invitation (fetched from storage by slug). It shadows the root provider
 * for its subtree — every template component still just calls
 * useInvitation() — but never touches localStorage and ignores any edit
 * calls, since a generated invitation can never be edited by anyone.
 */
export function InvitationDataOverrideProvider({
  data,
  children,
}: {
  data: InvitationData;
  children: React.ReactNode;
}) {
  const noop = () => {};
  return (
    <InvitationContext.Provider
      value={{
        data,
        hydrated: true,
        launched: true,
        setLaunched: noop,
        setData: noop,
        updateData: noop,
        resetData: noop,
      }}
    >
      {children}
    </InvitationContext.Provider>
  );
}

export function useInvitation() {
  const ctx = useContext(InvitationContext);
  if (!ctx) throw new Error("useInvitation must be used within InvitationProvider");
  return ctx;
}
