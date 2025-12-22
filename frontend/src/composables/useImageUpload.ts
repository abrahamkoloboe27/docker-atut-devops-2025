import { ref } from 'vue';
import { validateImageFile } from '../utils/imageHelpers';

export function useImageUpload() {
  const selectedFile = ref<File | null>(null);
  const error = ref<string>('');

  const handleFileChange = (file: File) => {
    if (!validateImageFile(file)) {
      error.value = 'Please select a valid image file (JPG, PNG)';
      return;
    }

    selectedFile.value = file;
    error.value = '';
  };

  const resetUpload = () => {
    selectedFile.value = null;
    error.value = '';
  };

  return {
    selectedFile,
    error,
    handleFileChange,
    resetUpload
  };
}