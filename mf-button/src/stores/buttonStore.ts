import { atom, useAtom } from "jotai";

const countAtom = atom(0);
const useCount = (): [number, (newValue: number) => void] => useAtom(countAtom);
export { useCount };
