<script setup lang="ts">
import WarehouseController from '@/actions/App/Http/Controllers/WarehouseController';
import { useWarehouseActions } from '@/Composable/Warehouses/useWarehouseActions';
import InputError from '@components/InputError.vue';
import { Button } from '@components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/ui/card';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Form } from '@inertiajs/vue3';
import { computed } from 'vue';

const { warehouseForEdit, resetWarehouse } = useWarehouseActions();

const formActions = computed(() => {
    if (warehouseForEdit.value && warehouseForEdit.value.uuid)
        return WarehouseController.update(warehouseForEdit.value.uuid);
    return WarehouseController.store();
});

const handleSuccess = () => {
    if (warehouseForEdit.value) {
        resetWarehouse();
    }
};
</script>

<script setup lang="ts"></script>

<template>
    <Card>
        <CardHeader>
            <CardTitle>Registro de almacen</CardTitle>
            <CardDescription>Formulario de registro de almacen</CardDescription>
        </CardHeader>
        <CardContent>
            <Form
                :key="warehouseForEdit?.uuid"
                resetOnSuccess
                @success="handleSuccess()"
                #default="{ errors }"
                :action="formActions"
                class="space-y-3"
            >
                <div class="space-y-1">
                    <Label for="prefix">Prefijo</Label>
                    <Input :defaultValue="warehouseForEdit?.prefix" name="prefix" />
                    <InputError :message="errors.prefix" />
                </div>
                <div class="space-y-1">
                    <Label for="name">Nombre</Label>
                    <Input :defaultValue="warehouseForEdit?.name" name="name" />
                    <InputError :message="errors.name" />
                </div>
                <div class="space-y-1">
                    <Label for="description">Descripcion</Label>
                    <Input :defaultValue="warehouseForEdit?.description" name="description" />
                    <InputError :message="errors.description" />
                </div>
                <div class="space-y-1">
                    <Label>Ubicacion</Label>
                    <Input :defaultValue="warehouseForEdit?.location" name="location" />
                </div>
                <div class="flex gap-3 justify-end mt-5">
                    <Button @click="resetWarehouse" variant="outline" type="reset">Limpiar</Button>

                    <Button>{{ warehouseForEdit ? 'Actualizar' : 'Registrar' }}</Button>
                </div>
            </Form>
        </CardContent>
    </Card>
</template>
