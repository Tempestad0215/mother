<script setup lang="ts">
import { useWarehouseActions } from '@/Composable/Warehouses/useWarehouseActions';
import { WarehouseBaseI } from '@/Interfaces/WarehouseInterface';
import FRegister from '@/Pages/Setting/WH/FRegister.vue';
import FShow from '@/Pages/Setting/WH/FShow.vue';
import { Separator } from '@components/ui/separator';

const propsW = defineProps<{
    warehouses: WarehouseBaseI[];
}>();
</script>

<template>
    <div>
        <FRegister />
        <Separator class="mt-5" />
        <FShow :warehouses="propsW.warehouses" class="mt-5" />
    </div>
</template>
