import WarehouseController from '@/actions/App/Http/Controllers/WarehouseController';
import { useConfirmation } from '@/Composable/useConfirmation';
import { WarehouseBaseI } from '@/Interfaces/WarehouseInterface';
import { router } from '@inertiajs/vue3';
import { ref } from 'vue';

const warehouseForEdit = ref<WarehouseBaseI | null>(null);

export function useWarehouseActions() {
    const { openModal } = useConfirmation<WarehouseBaseI>();

    const editWarehouse = (item: WarehouseBaseI | null) => {
        warehouseForEdit.value = item;
    };

    const resetWarehouse = () => {
        warehouseForEdit.value = null;
    };

    const deleteWarehouse = (item: WarehouseBaseI | null) => {
        if (!item) return;

        router.delete(WarehouseController.destroy(item.uuid));
    };

    return {
        editWarehouse,
        warehouseForEdit,
        resetWarehouse,
        deleteWarehouse,
    };
}
