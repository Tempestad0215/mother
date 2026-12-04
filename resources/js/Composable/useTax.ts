import TaxController from '@/actions/App/Http/Controllers/TaxController';
import { TaxBaseI } from '@/Interfaces/TaxInterface';
import { router } from '@inertiajs/vue3';
import { ref } from 'vue';

const taxForEdit = ref<TaxBaseI | null>(null);

export function useTax() {
    const editData = (data: TaxBaseI) => {
        taxForEdit.value = data;
    };

    const resetEditData = () => {
        taxForEdit.value = null;
    };

    const destroyData = (data: TaxBaseI | null) => {
        if (!data?.uuid) return;
        router.delete(TaxController.destroy(data.uuid));
    };

    return {
        taxForEdit,
        editData,
        resetEditData,
        destroyData,
    };
}
