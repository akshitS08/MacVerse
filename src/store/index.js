import { create } from 'zustand';
// zustand is used to create a store for macbook and it can access by different components.
// It will used to manage the state of the macbook color and scale.

const useMacbookStore = create((set) => ({
    color: '#2e2c2e',
    setColor: (color) => set({color}),
    // setColor is used to change the value of the color

    scale: 0.08,
    setScale: (scale) => set({scale}),

    reset: () => set({color: '#2e2c2e', scale: 0.08}),
}))

export default useMacbookStore;