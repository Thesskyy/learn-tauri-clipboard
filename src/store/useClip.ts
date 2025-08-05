import { create } from "zustand";
import type { ClipboardState } from "../types/clipboard";
import {
  readClipboardText,
  writeClipboardText,
  fetchClipboardHistory,
} from "../services/clipboard";

export const useClip = create<ClipboardState>((set, get) => ({
  text: "",
  clips: [],
  setText: (text) => set({ text }),

  refresh: async () => {
    const list = await fetchClipboardHistory();
    set({ clips: list });
  },

  read: async () => {
    const text = await readClipboardText();
    set({ text });
  },

  write: async () => {
    const { text, refresh } = get();
    await writeClipboardText(text);
    refresh();
  },
}));
