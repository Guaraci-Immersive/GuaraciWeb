import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { COUNCILS, defaultProfile, type Availability, type Profile } from "./data";

const STORAGE_KEY = "ortovita.profile";

interface ProfileContextValue {
  profile: Profile;
  /** "CREFITO 12345/SP" */
  registrationLabel: string;
  updateProfile: (changes: Partial<Omit<Profile, "availability">>) => void;
  setAvailability: (availability: Availability) => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

function load(): Profile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProfile;

    const saved = JSON.parse(raw) as Partial<Profile>;
    return {
      name: typeof saved.name === "string" && saved.name ? saved.name : defaultProfile.name,
      council: COUNCILS.includes(saved.council as never) ? (saved.council as Profile["council"]) : defaultProfile.council,
      registration: typeof saved.registration === "string" && saved.registration ? saved.registration : defaultProfile.registration,
      email: typeof saved.email === "string" ? saved.email : defaultProfile.email,
      photo: typeof saved.photo === "string" ? saved.photo : null,
      availability: ["online", "busy", "offline"].includes(saved.availability as string)
        ? (saved.availability as Availability)
        : defaultProfile.availability,
    };
  } catch {
    return defaultProfile;
  }
}

function save(profile: Profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // armazenamento cheio/bloqueado: o perfil continua válido só nesta sessão
  }
}

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(load);

  const commit = useCallback((next: (current: Profile) => Profile) => {
    setProfile((current) => {
      const updated = next(current);
      save(updated);
      return updated;
    });
  }, []);

  const updateProfile = useCallback<ProfileContextValue["updateProfile"]>(
    (changes) => commit((current) => ({ ...current, ...changes })),
    [commit],
  );

  const setAvailability = useCallback(
    (availability: Availability) => commit((current) => ({ ...current, availability })),
    [commit],
  );

  const value = useMemo(
    () => ({
      profile,
      registrationLabel: `${profile.council} ${profile.registration}`,
      updateProfile,
      setAvailability,
    }),
    [profile, updateProfile, setAvailability],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext);
  if (!context) throw new Error("useProfile deve ser usado dentro de <ProfileProvider>");
  return context;
}
