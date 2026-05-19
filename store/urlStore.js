import { create } from "zustand";

const urlStore = create((set) => ({
    redirectUrl: "",

    setRedirectUrl: (url) => set({ redirectUrl: url }),
}));

export default urlStore;