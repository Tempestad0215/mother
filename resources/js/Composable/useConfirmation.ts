import { Ref, ref } from 'vue';

export interface ConfirmationOption<T> {
    data?: T | null;
    title?: string;
    text?: string;
    confirmText?: string;
}

const openDialog = ref<boolean>(false);
const selectedData = ref<unknown>(null);
const modalTitle = ref<string>('Confirmar accion');
const modalText = ref<string>('¿Estás seguro de que deseas continuar?');
const confirmButtonText = ref<string>('Confirmar');

export function useConfirmation<T>() {
    const openModal = (options: ConfirmationOption<T> = {}) => {
        selectedData.value = options.data ?? null;
        modalTitle.value = options.title ?? 'Confirmar accion';
        modalText.value = options.text ?? '¿Estás seguro de que deseas continuar?';
        confirmButtonText.value = options.confirmText ?? 'Confirmar';
        openDialog.value = true;
    };

    const closeModal = () => {
        openDialog.value = false;
        selectedData.value = null;
    };

    return {
        openDialog,
        selectedData: selectedData as Ref<T | null>,
        modalTitle,
        modalText,
        confirmButtonText,
        openModal,
        closeModal,
    };
}
