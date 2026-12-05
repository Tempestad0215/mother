<script setup lang="ts">
import { useConfirmation } from '@/Composable/useConfirmation';
import { useWarehouseActions } from '@/Composable/Warehouses/useWarehouseActions';
import { WarehouseBaseI } from '@/Interfaces/WarehouseInterface';
import { WarehouseColumn } from '@/Pages/Setting/WH/WarehouseColumn';
import ConfirmationModal from '@components/ConfirmationModal.vue';
import DataTableField from '@components/DataTableField.vue';
import { computed } from 'vue';

const propsW = defineProps<{
    warehouses: WarehouseBaseI[];
}>();

const { editWarehouse, deleteWarehouse } = useWarehouseActions();
const { openModal, selectedData } = useConfirmation<WarehouseBaseI>();

const handlerDelete = (item: WarehouseBaseI) => {
    openModal({
        data: item,
        text: `Seguro que desea eliminar el almacen "${item.name}"`,
        confirmText: 'Confirmar',
        title: 'Desea eliminar?',
    });
};

const deleteData = (item: WarehouseBaseI | null) => {
    deleteWarehouse(item);
};

const columns = computed(() => WarehouseColumn(editWarehouse, handlerDelete));
</script>

<template>
    <!-- Cuentas registrada -->
    <DataTableField :data="warehouses" :columns="columns" />

    <ConfirmationModal @confirm="deleteData" :data="selectedData" />
</template>
