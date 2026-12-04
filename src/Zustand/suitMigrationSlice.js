import { create } from 'zustand';
import axiosInstance from '../Constant/axiosInstance';

const useSuitMigrationStore = create((set) => ({
  loading: false,
  result: null,
  error: null,
  migrateStudents: async () => {
    set({ loading: true, error: null, result: null });
    try {
      const schoolId = sessionStorage.getItem('SchoolId');
      if (!schoolId) {
        const errorMsg = 'School ID not found in session. Please log in again.';
        set({ error: errorMsg });
        return { success: false, error: errorMsg };
      }
      const res = await axiosInstance.post(`/api/SuitMigration/migrate-students/${encodeURIComponent(schoolId)}`);
      const payload = res.data?.data ?? res.data;
      set({ result: payload });
      return { success: true, data: payload };
    } catch (err) {
      const responseData = err.response?.data;
      const errorPayload =
        (typeof responseData === 'string' && responseData) ||
        responseData?.message ||
        responseData?.Message ||
        responseData?.data?.message ||
        responseData?.data?.Message ||
        responseData?.data?.errors?.[0] ||
        err.message ||
        'Error migrating students';
      set({ error: errorPayload });
      return { success: false, error: errorPayload };
    } finally {
      set({ loading: false });
    }
  },
  clear: () => set({ result: null, error: null }),
}));

export default useSuitMigrationStore;
