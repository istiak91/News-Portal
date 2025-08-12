import create from "zustand";
const useStore = create((set) => ({
  user: null,
  setUser: (u, t) => {
    set({ user: u });
    if (t) localStorage.setItem("t", t);
  },
  logout: () => {
    localStorage.removeItem("t");
    set({ user: null });
  }
}));
export default useStore;
