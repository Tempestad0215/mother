<script setup lang="ts" generic="T">
import { useConfirmation } from '@/Composable/useConfirmation';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@components/ui/alert-dialog';

const propsW = withDefaults(
    defineProps<{
        data?: T | null;
    }>(),
    {
        data: undefined,
    }
);

const { openDialog, modalTitle, modalText, confirmButtonText, closeModal, selectedData } =
    useConfirmation();

const emit = defineEmits<{
    (e: 'confirm', data: T | null): void;
}>();

const handleOpenChange = (open: boolean) => {
    if (!open) {
        closeModal();
    }
};

const handleConfirm = () => {
    const payload = (propsW.data ?? selectedData.value ?? null) as T | null;

    emit('confirm', payload);
    closeModal();
};
</script>

<template>
    <AlertDialog :open="openDialog" @update:open="handleOpenChange">
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>{{ modalTitle }}</AlertDialogTitle>
                <AlertDialogDescription>{{ modalText }}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel @click="closeModal">Cancelar</AlertDialogCancel>
                <AlertDialogAction @click="handleConfirm">
                    {{ confirmButtonText }}
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
</template>
