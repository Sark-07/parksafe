import { create } from 'zustand';

interface BookingState {
  // Selected booking flow state
  selectedPlotId: string | null;
  selectedSlotId: string | null;
  selectedVehicleId: string | null;
  selectedDuration: number;

  // Actions
  selectPlot: (plotId: string) => void;
  selectSlot: (slotId: string) => void;
  selectVehicle: (vehicleId: string) => void;
  setDuration: (hours: number) => void;
  resetBookingFlow: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedPlotId: null,
  selectedSlotId: null,
  selectedVehicleId: null,
  selectedDuration: 1,

  selectPlot: (plotId) => set({ selectedPlotId: plotId }),
  selectSlot: (slotId) => set({ selectedSlotId: slotId }),
  selectVehicle: (vehicleId) => set({ selectedVehicleId: vehicleId }),
  setDuration: (hours) => set({ selectedDuration: hours }),
  resetBookingFlow: () =>
    set({
      selectedPlotId: null,
      selectedSlotId: null,
      selectedVehicleId: null,
      selectedDuration: 1,
    }),
}));
