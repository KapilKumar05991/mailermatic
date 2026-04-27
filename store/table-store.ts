
import { create } from 'zustand'

interface TableState {
    fields: string[]
    data: any[]
    setFields: (fields: string[]) => void
    setData: (data: any[]) => void
    addData: (data: any) => void
    reset: () => void
}

export const useTableStore = create<TableState>()((set, get) => ({
    fields: ["Email"],
    data: [],
    setFields: (fields: string[]) => {
        set({ fields })
        console.log(get().fields)
    },
    setData: (data: any[]) => {
        set({ data })
        console.log(get().data)
    },
    addData: (data: any) => {
        set({ data: [...get().data, data] })
        console.log(get().data)
    },
    reset: () => set(useTableStore.getInitialState()),
}))