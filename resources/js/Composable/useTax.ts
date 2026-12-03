import { TaxBaseI } from '@/Interfaces/TaxInterface';
import { ref } from 'vue';

const taxForEdit = ref<TaxBaseI | null>(null);

export function useTax() {
    const editData = (data: TaxBaseI) => {
        taxForEdit.value = data;
    };

    const resetEditData = () => {
        taxForEdit.value = null;
    };

    return {
        taxForEdit,
        editData,
        resetEditData,
    };
}
