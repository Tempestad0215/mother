<script setup lang="ts">
import TaxController from '@/actions/App/Http/Controllers/TaxController';
import { useConfirmation } from '@/Composable/useConfirmation';
import { useTax } from '@/Composable/useTax';
import { TaxBaseI } from '@/Interfaces/TaxInterface';
import { TaxColumn } from '@/Pages/Setting/Tax/TaxColumn';
import ConfirmationModal from '@components/ConfirmationModal.vue';
import DataTableField from '@components/DataTableField.vue';
import InputError from '@components/InputError.vue';
import { Button } from '@components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/ui/card';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import {
    NumberField,
    NumberFieldContent,
    NumberFieldDecrement,
    NumberFieldIncrement,
    NumberFieldInput,
} from '@components/ui/number-field';
import { Separator } from '@components/ui/separator';
import { Form } from '@inertiajs/vue3';
import { computed, ref } from 'vue';

const props = defineProps<{
    taxes: TaxBaseI[];
}>();

const isEditing = ref(false);

const { taxForEdit, editData, resetEditData, destroyData } = useTax();
const { openModal, selectedData } = useConfirmation<TaxBaseI>();

const formAction = computed(() => {
    const uuid = taxForEdit.value?.uuid;

    if (!uuid) {
        return TaxController.store();
    }

    return TaxController.update(uuid);
});

const handleDeleteRequest = (tax: TaxBaseI) => {
    openModal({
        data: tax,
        title: 'Eliminar Impuesto',
        text: `Desea eliminar "${tax.name}"`,
        confirmText: 'Eliminar',
    });
};

const confirmDialog = (data: TaxBaseI | null) => {
    destroyData(data);
};

const columns = computed(() => TaxColumn(editData, handleDeleteRequest));
</script>

<template>
    <div>
        <Card>
            <CardHeader>
                <CardTitle>Registro de Impuesto</CardTitle>
                <CardDescription>Formulario de Impuesto</CardDescription>
            </CardHeader>
            <CardContent>
                <Form
                    :key="taxForEdit?.uuid ?? 'create'"
                    resetOnSuccess
                    @success="resetEditData()"
                    :action="formAction"
                    #default="{ errors }"
                    class="space-y-3"
                >
                    <div class="space-y-2">
                        <Label for="name">Nombre</Label>
                        <Input :defaultValue="taxForEdit?.name" name="name" />
                        <InputError :message="errors.name" />
                    </div>
                    <div class="space-y-2">
                        <Label for="description">Descripcion</Label>
                        <Input :defaultValue="taxForEdit?.description" name="description" />
                        <InputError :message="errors.description" />
                    </div>
                    <div>
                        <NumberField
                            :default-value="taxForEdit?.rate ? Number(taxForEdit.rate) : undefined"
                            id="percent"
                            :step="0.01"
                            :formatOptions="{
                                style: 'decimal',
                            }"
                        >
                            <Label for="percent">Porcentaje</Label>
                            <NumberFieldContent>
                                <NumberFieldDecrement />
                                <NumberFieldInput name="rate" />
                                <NumberFieldIncrement />
                            </NumberFieldContent>
                        </NumberField>
                        <InputError :message="errors.rate" />
                    </div>
                    <div class="mt-5 gap-3 flex justify-end">
                        <Button type="button" @click="resetEditData()" variant="outline"
                            >Limpiar</Button
                        >
                        <Button>Registrar</Button>
                    </div>
                </Form>
            </CardContent>
        </Card>
        <Separator class="mt-5" />
        <DataTableField class="mt-5" :columns="columns" :data="props.taxes" />

        <ConfirmationModal :data="selectedData" @confirm="confirmDialog" />
    </div>
</template>
