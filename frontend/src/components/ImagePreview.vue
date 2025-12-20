<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from 'vue';

const props = withDefaults(defineProps<{
  file: File | null;
}>(), {
  file: null
});

const imageUrl = ref<string>('');

const updateImageUrl = (newFile: File | null) => {
  if (imageUrl.value) {
    URL.revokeObjectURL(imageUrl.value);
  }
  
  if (newFile) {
    imageUrl.value = URL.createObjectURL(newFile);
  } else {
    imageUrl.value = '';
  }
};

// Watch avec immediate: true pour se déclencher au premier rendu
watch(() => props.file, updateImageUrl, { immediate: true });

// Nettoyage lors du démontage du composant
onBeforeUnmount(() => {
  if (imageUrl.value) {
    URL.revokeObjectURL(imageUrl.value);
  }
});
</script>

<template>
  <div v-if="imageUrl" class="image-preview mt-3">
    <img :src="imageUrl" alt="Preview" class="img-fluid rounded" style="max-height: 300px" />
  </div>
</template>