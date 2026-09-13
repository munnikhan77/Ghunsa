<template>
  <div class="tw-p-4 tw-flex tw-flex-col tw-gap-4">
    <div class="H4 tw-text-primary-700">Visitors</div>

    <div class="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 xl:tw-grid-cols-4 tw-gap-4">
      <div
        v-for="card in cards"
        :key="card.label"
        class="tw-border tw-border-primary-100 tw-rounded-lg tw-bg-white tw-p-4"
      >
        <div class="tw-text-sm tw-text-gray-500">{{ card.label }}</div>
        <div class="tw-mt-2 tw-text-2xl tw-font-semibold tw-text-primary-700">
          {{ loading && !rows.length ? '—' : card.visitors }}
        </div>
        <div class="tw-mt-1 tw-text-xs tw-text-gray-400">
          {{ loading && !rows.length ? '' : `${card.pageViews} page views` }}
        </div>
      </div>
    </div>

    <q-table
      flat
      bordered
      :rows="rows"
      :columns="columns"
      :loading="loading"
      row-key="id"
      v-model:pagination="pagination"
      :rows-per-page-options="[10, 20, 50, 100]"
      table-class="tw-text-gray-600"
      table-header-class="tw-bg-primary-50 tw-text-primary-700"
      @request="onRequest"
    >
      <template v-slot:no-data>
        <div class="tw-w-full tw-py-10 tw-text-center tw-text-gray-500">
          No visitor records yet. Open the website to start collecting visits.
        </div>
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { api } from 'boot/axios'
import type { QTableProps } from 'quasar'
import type { TableColumn } from 'src/interfaces/uitable.interface'

interface VisitorCounts {
  visitors: number
  page_views: number
}

interface VisitorRecord {
  id: number
  sn: number
  page: string
  path: string
  visited_at: string
}

const loading = ref(true)
const rows = ref<VisitorRecord[]>([])
const summary = ref({
  today: { visitors: 0, page_views: 0 } as VisitorCounts,
  week: { visitors: 0, page_views: 0 } as VisitorCounts,
  month: { visitors: 0, page_views: 0 } as VisitorCounts,
  total: { visitors: 0, page_views: 0 } as VisitorCounts,
})

const pagination = ref({
  sortBy: 'id',
  descending: true,
  page: 1,
  rowsPerPage: 10,
  rowsNumber: 0,
})

const columns: TableColumn[] = [
  { name: 'sn', label: 'SN', field: 'sn', align: 'left' },
  { name: 'page', label: 'Page', field: 'page', align: 'left' },
  { name: 'path', label: 'Path', field: 'path', align: 'left' },
  { name: 'visited_at', label: 'Visited At', field: 'visited_at', align: 'left' },
]

const cards = computed(() => [
  { label: 'Today', visitors: summary.value.today.visitors, pageViews: summary.value.today.page_views },
  { label: 'This week', visitors: summary.value.week.visitors, pageViews: summary.value.week.page_views },
  { label: 'This month', visitors: summary.value.month.visitors, pageViews: summary.value.month.page_views },
  { label: 'Total', visitors: summary.value.total.visitors, pageViews: summary.value.total.page_views },
])

const fetchVisitors = async (page: number, rowsPerPage: number) => {
  loading.value = true
  try {
    const response = await api.get('/admin/visitors', {
      params: { page, per_page: rowsPerPage },
    })
    const data = response.data
    const records = data.records

    summary.value = data.summary
    rows.value = records?.data ?? []
    pagination.value.page = records?.current_page ?? page
    pagination.value.rowsPerPage = records?.per_page ?? rowsPerPage
    pagination.value.rowsNumber = records?.total ?? 0
  } catch (err) {
    console.error('Failed to load visitors:', err)
  } finally {
    loading.value = false
  }
}

const onRequest: QTableProps['onRequest'] = (props) => {
  const { page, rowsPerPage } = props.pagination
  pagination.value.page = page
  pagination.value.rowsPerPage = rowsPerPage
  void fetchVisitors(page, rowsPerPage)
}

onMounted(() => {
  void fetchVisitors(pagination.value.page, pagination.value.rowsPerPage)
})
</script>
