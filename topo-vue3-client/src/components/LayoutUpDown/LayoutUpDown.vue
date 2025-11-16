<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    fullType?: 'absFull' | 'flexFull' | 'sizeFull'
    isBordeRadius?: boolean
  }>(),
  {
    fullType: 'sizeFull',
    isBordeRadius: true,
  }
)
</script>
<template>
  <div
    class="layoutUpDownWrap"
    :class="[props.fullType, props.isBordeRadius ? 'isBordeRadius' : '']"
  >
    <div class="layoutUpDownAuto" v-if="$slots.up">
      <slot name="up"></slot>
    </div>
    <slot name="extra"></slot>
    <div class="layoutUpDownRest">
      <slot></slot>
    </div>
    <div class="layoutUpDownAuto" v-if="$slots.down">
      <slot name="down"></slot>
    </div>
  </div>
</template>
<style scoped lang="less">
.layoutUpDownWrap {
  display: flex;
  flex-direction: column;
  > .layoutUpDownAuto {
    flex: 0 0 auto;
  }
  > .layoutUpDownRest {
    flex: 1;
    height: 0;
  }
}
.isBordeRadius {
  border-radius: 3px;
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
