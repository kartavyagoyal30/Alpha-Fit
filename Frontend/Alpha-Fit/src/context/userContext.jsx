import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

export const UserContext = createContext(null);

export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Keep this stable
  const setAuthHeader = useCallback((token) => {
    if (token) {
      axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axiosInstance.defaults.headers.common["Authorization"];
    }
  }, []);

  // Hydrate on mount (or when the token changes)
  useEffect(() => {
    let alive = true;
    const token = localStorage.getItem("token");

    if (!token) {
      setAuthHeader(null);
      setLoading(false);
      return () => {
        alive = false;
      };
    }

    setAuthHeader(token);

    (async () => {
      try {
        const res = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
        if (!alive) return;

        // Avoid redundant state updates that can contribute to loops
        setUser((prev) => {
          const next = res.data;
          if (prev && next && (prev.id || prev._id) === (next.id || next._id)) {
            return prev;
          }
          return next;
        });
      } catch (err) {
        if (!alive) return;
        if (err?.response?.status === 401) {
          localStorage.removeItem("token");
          setAuthHeader(null);
          setUser(null);
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [setAuthHeader]); // keep deps minimal and stable
  // Note: if you later read token from state instead of localStorage, add it here as a dep

  // Called after successful login/register
  const updateUser = useCallback(
    (userData) => {
      if (userData?.token) {
        localStorage.setItem("token", userData.token);
        setAuthHeader(userData.token);
      }
      // Store returned profile or minimal user object
      setUser((prev) => {
        const next = userData.user || userData;
        if (prev && next && (prev.id || prev._id) === (next.id || next._id)) {
          return prev;
        }
        return next;
      });
      setLoading(false);
    },
    [setAuthHeader]
  );

  // Update only avatar URL
  const setUserAvatar = useCallback((url) => {
    setUser((prev) => (prev ? { ...prev, avatarUrl: url } : prev));
  }, []);

  // Logout/clear
  const cleanUser = useCallback(() => {
    localStorage.removeItem("token");
    setAuthHeader(null);
    setUser(null);
  }, [setAuthHeader]);

  const value = useMemo(
    () => ({ user, loading, updateUser, cleanUser, setUserAvatar }),
    [user, loading, updateUser, cleanUser, setUserAvatar]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}





// import {
//   createContext,
//   useCallback,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";
// import axiosInstance from "../utils/axiosInstance";
// import { API_PATHS } from "../utils/apiPaths";

// export const UserContext = createContext(null);

// export default function UserProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Sync axios auth header with the token in storage
//   const setAuthHeader = useCallback((token) => {
//     if (token) {
//       axiosInstance.defaults.headers.common[
//         "Authorization"
//       ] = `Bearer ${token}`;
//     } else {
//       delete axiosInstance.defaults.headers.common["Authorization"];
//     }
//   }, []);

//   // Hydrate on mount
//   useEffect(() => {
//     let alive = true;
//     const token = localStorage.getItem("token");
//     if (!token) {
//       setAuthHeader(null);
//       setLoading(false);
//       return;
//     }
//     setAuthHeader(token);

//     (async () => {
//       try {
//         const res = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
//         if (!alive) return;
//         setUser(res.data);
//       } catch (err) {
//         if (!alive) return;
//         // Token invalid; clear session
//         if (err?.response?.status === 401) {
//           localStorage.removeItem("token");
//           setAuthHeader(null);
//           setUser(null);
//         }
//       } finally {
//         if (alive) setLoading(false);
//       }
//     })();

//     return () => {
//       alive = false;
//     };
//   }, [setAuthHeader]);

//   // Called after successful login/register
//   const updateUser = useCallback(
//     (userData) => {
//       // Expect userData to include token and user fields
//       if (userData?.token) {
//         localStorage.setItem("token", userData.token);
//         setAuthHeader(userData.token);
//       }
//       // If backend returned full user profile, store that; otherwise keep minimal and let hydration refetch
//       setUser(userData.user || userData);
//       setLoading(false);
//     },
//     [setAuthHeader]
//   );

//   // Narrow helper to update only the avatar URL after upload
//   const setUserAvatar = useCallback(
//     (url) => {
//       setUser((prev) => (prev ? { ...prev, avatarUrl: url } : prev));
//     },
//     []
//   );

//   // Logout/clear
//   const cleanUser = useCallback(() => {
//     localStorage.removeItem("token");
//     setAuthHeader(null);
//     setUser(null);
//   }, [setAuthHeader]);

//   const value = useMemo(
//     () => ({ user, loading, updateUser, cleanUser,setUserAvatar }),
//     [user, loading, updateUser, cleanUser]
//   );

//   return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
// }
