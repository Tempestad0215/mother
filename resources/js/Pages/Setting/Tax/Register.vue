<script setup lang="ts">
import TaxController from '@/actions/App/Http/Controllers/TaxController';
import { useTax } from '@/Composable/useTax';
import { TaxBaseI } from '@/Interfaces/TaxInterface';
import { TaxColumn } from '@/Pages/Setting/Tax/TaxColumn';
import tax from '@/routes/tax';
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

const { taxForEdit, editData, resetEditData } = useTax();

const formAction = computed(() => {
    const uuid = taxForEdit.value?.uuid;

    if (!uuid) {
        return TaxController.store();
    }

    return TaxController.update(uuid);
});
</script>

<template>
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
    <Separator />
    <DataTableField :columns="TaxColumn(editData)" :data="props.taxes" />

    <!-- <AppLayout>
        <Card>
            <template #title>
                <div>
                    <BreadCrumbComponent :itemOptions="itemsSettings" />
                </div>
                <div class="text-right">
                    <Button @click="createTax = true" title="Nuevo">
                        <template #icon>
                            <SquarePlus />
                        </template>
                    </Button>
                </div>
            </template>
            <template #content>
                <DataTable :value="taxes">
                    <Column field="name" header="Nombre" />
                    <Column field="description" header="Descripcion" />
                    <Column :field="(data: TaxBaseI) => `${data.rate} %`" header="Tasa" />
                    <Column class="w-40" header="Act">
                        <template #body="{ data }: { data: TaxBaseI }">
                            <div class="space-x-3">
                                <Button
                                    @click="editData(data)"
                                    class="pt-1 h-8"
                                    title="Editar"
                                    icon="pi pi-file-edit"
                                />
                                <Button
                                    @click="deleteData(data, $event)"
                                    class="pt-1 h-8"
                                    title="Elimianr"
                                    severity="danger"
                                    icon="pi pi-trash"
                                />
                            </div>
                        </template>
                    </Column>
                </DataTable>
            </template>
        </Card>

        <Dialog modal v-model:visible="createTax" header="Registro de Unidad">
            <form class="w-100" @submit.prevent="submit">
                <FloatLabel class="mt-5" variant="on">
                    <InputText v-model="form.name" class="w-full" id="name" />
                    <label for="name">Nombre</label>
                </FloatLabel>
                <FloatLabel variant="on" class="mt-5">
                    <InputText v-model="form.description" class="w-full" id="name" />
                    <label for="name">Descripcion</label>
                </FloatLabel>
                <FloatLabel variant="on" class="mt-5">
                    <InputNumber
                        suffix="%"
                        v-model="form.rate"
                        :min="0"
                        :max="100"
                        class="w-full"
                        id="name"
                    />
                    <label for="name">Descripcion</label>
                </FloatLabel>
                <div class="mt-5 text-right">
                    <Button type="submit" label="Registrar">
                        <template #icon>
                            <Forward />
                        </template>
                    </Button>
                </div>
            </form>
        </Dialog>
    </AppLayout> -->
</template>
