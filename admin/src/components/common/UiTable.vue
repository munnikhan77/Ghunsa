<template>
  <q-table
    flat
    bordered
    :rows="rows"
    :columns="columns"
    :loading="loading"
    :dense="dense"
    :row-key="rowKey"
    :selected-rows-label="getSelectedString"
    :selection="selection"
    v-model:selected="selected"
    :visible-columns="visibleColumns"
    v-model:pagination="pagination"
    :hide-pagination="!showPagination"
    :hide-header="hideHeader"
    table-class="tw-text-gray-600 tw-flex-grow"
    table-header-class="tw-bg-primary-50 tw-text-primary-700"
    @row-click="handleRowClick"
    @request="onRequest"
  >
    <template v-for="s in slots" v-slot:[`body-cell-${s}`]="props">
      <slot v-if="s && props" :name="`body-cell-${s}`" :props="props"></slot>
    </template>

    <template
      v-for="(s, index) in customSlots"
      :key="index"
      v-slot:[`body-cell-${s}`]="props: { row: any }"
    >
      <q-td :props="props">
        <slot :name="s" :row="props.row"></slot>
      </q-td>
    </template>

    <template
      v-for="(colName, idx) in copyOnClickColumns"
      :key="`copy-col-${idx}`"
      v-slot:[`body-cell-${colName}`]="props"
    >
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-2">
          <span
            class="tw-cursor-pointer tw-text-primary hover:tw-underline tw-truncate"
            :title="props.row?.[colName]"
            @click="copyCell(props.row?.[colName])"
          >
            {{ props.row?.[colName] ?? '-' }}
          </span>
        </div>
      </q-td>
    </template>

    <template v-if="actionColumn" v-slot:[`body-cell-${actionColumn}`]="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-2">
          <UiButton
            v-for="(btn, idx) in (typeof actionButtons === 'function' ? actionButtons(props.row) : [])"
            :key="idx"
            :label="btn.label"
            :variant="btn.variant || 'primary'"
            :disable="btn.disabled"
            :loading="btn.loading"
            :class="btn.class"
            :style="btn.style"
            @click="btn.onClick && btn.onClick(props.row)"
          />
        </div>
      </q-td>
    </template>

    <template v-slot:body-cell-customer="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4">
          <slot name="body-cell-customer" v-bind="props"></slot>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-status="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4">
          <slot name="body-cell-status" v-bind="props"></slot>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-reviewedBy="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4">
          <slot name="body-cell-reviewedBy" v-bind="props"></slot>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-listView="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4">
          <slot name="body-cell-listView" v-bind="props"></slot>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-actions="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4">
          <slot name="body-cell-actions" v-bind="props"></slot>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-columns="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4 tw-w-full">
          <slot name="body-cell-columns" v-bind="props"></slot>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-sn="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4 tw-w-full">
          <slot name="body-cell-sn" v-bind="props"></slot>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-history-content="props">
      <q-td :props="props">
        <div class="tw-flex tw-items-center tw-gap-4">
          <slot name="body-cell-history-content" v-bind="props"></slot>
        </div>
      </q-td>
    </template>

    <template v-slot:no-data>
      <div
        class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-w-full tw-h-[167.26px] tw-gap-2"
      >
        <q-icon size="55px" :name="`img:${empty_folder}`" />
        <div class="P3 tw-text-gray-500">No data</div>
      </div>
    </template>

    <template v-if="showBottom" #bottom>
      <slot name="bottom"></slot>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

import empty_folder from 'src/assets/svgs/empty-folder.svg'

import type { TableColumn } from 'src/interfaces/uitable.interface'
import UiButton from 'src/components/common/UiButton.vue'
import { Notify } from 'quasar'
import { copyToClipboard } from 'src/utils/clipboard'

interface Props {
  columns?: TableColumn[]
  rows: any[]
  visibleColumns?: any[]
  loading?: boolean
  dense?: boolean
  selection?: 'none' | 'single' | 'multiple'
  slots?: any[]
  showPagination?: boolean
  showBottom?: boolean
  rowKey?: string
  hideHeader?: boolean
  customSlots?: string[]
  rowsNumber?: number
  actionColumn?: string
  actionButtons?: (row: any) => any[]
  copyOnClickColumns?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  dense: false,
  selection: 'none',
  showPagination: true,
  showBottom: false,
  rowKey: 'name',
  hideHeader: false,
  customSlots: () => [],
  copyOnClickColumns: () => [],
})

const emit = defineEmits<{
  (e: 'row-click', val: any): void
  (e: 'page-change', page: number): void
  (e: 'rows-per-page-change', rows: number): void
  (e: 'pagination-change', val: any): void
}>()

const selected = ref([])
const pagination = ref({
  sortBy: 'desc',
  descending: false,
  rowsNumber: props.rowsNumber as number,
  page: 1,
  rowsPerPage: 10,
})

watch(
  () => props.rowsNumber,
  (newVal) => {
    if (newVal) {
      pagination.value.rowsNumber = newVal
    }
  },
)

const onRequest = (req: any) => {
  const { page, rowsPerPage } = req.pagination
  emit('pagination-change', req.pagination)
  pagination.value.page = page
  pagination.value.rowsPerPage = rowsPerPage
}

const getSelectedString = () => {
  return selected.value.length === 0
    ? ''
    : `${selected.value.length} record${selected.value.length > 1 ? 's' : ''} selected of ${props.rows.length}`
}

const handleRowClick = (event: any, row: any) => {
  emit('row-click', row)
}

const copyCell = async (text: string) => {
  const ok = await copyToClipboard(text)
  Notify.create({ type: ok ? 'positive' : 'negative', message: ok ? 'Copied to clipboard' : 'Failed to copy' })
}
</script>

<style lang="scss" scoped>
:deep(.q-table--bordered) {
  border: 1px solid #deeafb;
}

:deep(.q-table th) {
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}

:deep(.selected) {
  background-color: #f0f8fe;
}
</style>
