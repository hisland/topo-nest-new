<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    fullType?: 'absFull' | 'flexFull' | 'sizeFull'
  }>(),
  {
    fullType: 'sizeFull',
  }
)
</script>
<template>
  <div class="LayoutLeftRightWrap" :class="props.fullType">
    <div class="LayoutLeftRightFixed" v-if="$slots.left">
      <slot name="left"></slot>
    </div>
    <div class="LayoutLeftRightAuto">
      <!-- <div class="absFull"> -->
      <slot></slot>
      <!-- </div> -->
    </div>
    <div class="LayoutLeftRightFixed" v-if="$slots.right">
      <slot name="right"></slot>
    </div>
  </div>
</template>
<style scoped lang="less">
.LayoutLeftRightWrap {
  display: flex;
  > .LayoutLeftRightFixed {
    flex: 0 0 auto;
  }
  > .LayoutLeftRightAuto {
    flex: 1 1 auto;
    width: 0;
  }
}
.absFull {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
.flexFull {
  flex: 1 1 auto;
}
.sizeFull {
  height: 100%;
}
</style>
