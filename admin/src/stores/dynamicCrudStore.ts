import { api } from 'boot/axios'
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { getMetaDataFromStorage, saveMetaData } from 'src/utils/metaService'

interface GenericInterface {
  [key: string]: any
}

interface ApiResponse<T = any> {
  data: {
    data: T
    meta: T
  }
  [key: string]: any
}

function createExportBlob(fileName: string, content: string, encoding?: string): Blob {
  const isExcel = /\.xlsx?$/i.test(fileName)
  const mimeType = isExcel
    ? 'application/vnd.ms-excel;charset=utf-8;'
    : 'text/csv;charset=utf-8;'

  if (encoding === 'base64') {
    const binary = atob(content)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }
    return new Blob([bytes], { type: mimeType })
  }

  return new Blob([content], { type: mimeType })
}

function downloadBlob(blob: Blob, fileName: string) {
  const objectUrl = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = objectUrl
  link.download = fileName
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(objectUrl)
}

export function createDynamicStore(storeName: string, url: string) {
  return defineStore(storeName, () => {
    const apiUrl = ref(url)
    const isLoading = ref(false)
    const formDialog = ref(false)
    const childFormDialog = ref(false)
    const hidePipelineStageField = ref(false)

    const rowData = ref<any[]>([])
    const nodeData = ref<any[]>([])
    const listData = ref<any[]>([])
    const currentlySaved = ref(null)
    const formData = ref<GenericInterface>({})
    const showFormData = ref<any[]>([])
    const formType = ref('add')

    const filters = ref<Record<string, any>>({})
    const defaultFilters = ref<Record<string, any>>({})

    const query = ref('')
    const detailData = ref({})

    const pagination = ref({
      sortBy: 'id',
      descending: true,
      page: 1,
      rowsPerPage: 25,
      rowsNumber: 1,
      rowsPerPageOptions: [],
    })

    const view = ref('table')

    const kanbanColumn = ref<GenericInterface[]>([])
    const kanbanBasis = ref('')

    const kanbanData = ref<GenericInterface[]>([])
    const kanbanMeta = ref<GenericInterface>({})

    const kanbanOptions = ref([])
    const statusOptions = ref([])
    const statusBasis = ref('')

    const exportFileName = ref('exported_file')
    const exportFileType = ref('excel')
    const exportRowCount = ref(10)
    const mediaId = ref()
    const pristine = ref<GenericInterface>({})
    const selectedList = ref<any[]>([])
    const scrollRef = ref<any>(null)

    const isDirty = computed(() => {
      return JSON.stringify(pristine.value) !== JSON.stringify(formData.value)
    })

    const resetForm = () => {
      formData.value = {}
      formType.value = 'add'
    }

    function fetchMetaData(forceRefresh = false): Promise<ApiResponse> {
      const metaStore = getMetaDataFromStorage(storeName)
      if (metaStore && !forceRefresh) {
        return Promise.resolve({ data: metaStore })
      }

      return new Promise((resolve, reject) => {
        isLoading.value = true
        api
          .get(`${apiUrl.value}/meta-data`)
          .then((res) => {
            resolve(res)
            if (res?.data?.data) {
              saveMetaData(storeName, res?.data)
            } else {
              saveMetaData(storeName, res)
            }
          })
          .catch((err) => {
            reject(err)
          })
      })
    }

    function fetchData(): Promise<ApiResponse> {
      return new Promise((resolve, reject) => {
        isLoading.value = true
        const encodedFilter = encodeURIComponent(JSON.stringify(filters.value))
        api
          .get(
            `${apiUrl.value}?page=${pagination.value.page}&rowsPerPage=${pagination.value.rowsPerPage}&query=${query.value}&filters=${encodedFilter}&descending=${pagination.value.descending}&sortBy=${pagination.value.sortBy}&view=${view.value}`,
          )
          .then((res) => {
            isLoading.value = false
            rowData.value = res.data.data
            resolve(res)
          })
          .catch((err) => {
            reject(err)
          })
      })
    }

    const saveData = () => {
      return new Promise((resolve, reject) => {
        const form = convertToFormData(formData.value)

        api
          .post(`${apiUrl.value}`, form, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          })
          .then((res) => {
            resolve(res)
          })
          .catch((err) => {
            reject(err)
            console.log(err)
          })
      })
    }

    const exportData = () => {
      return new Promise((resolve, reject) => {
        if (exportRowCount.value <= 0) {
          return reject(new Error('Row count must be greater than 0'))
        }
        api
          .get(
            `${apiUrl.value}/export?rowsPerPage=${exportRowCount.value}&exportName=${exportFileName.value}&exportType=${exportFileType.value}&metaTotal=${pagination.value.rowsNumber}&filters=${encodeURIComponent(JSON.stringify(filters.value))}`,
          )
          .then((res) => {
            const fileName = res?.data?.data?.file_name || `${exportFileName.value}.csv`
            const content = res?.data?.data?.content
            const fileUrl = res?.data?.data?.url

            if (content) {
              downloadBlob(createExportBlob(fileName, content, res?.data?.data?.encoding), fileName)
            } else if (fileUrl) {
              window.open(fileUrl, '_blank', 'noopener,noreferrer')
            }

            resolve(res)
          })
          .catch((err) => {
            reject(err)
          })
      })
    }

    const importData = () => {
      return new Promise((resolve, reject) => {
        api
          .post(`${apiUrl.value}/import`, {
            mediaId: mediaId.value.id,
          })
          .then((res) => {
            console.log(res.data)
            resolve(res)
          })
          .catch((err) => {
            reject(err)
          })
      })
    }

    const editData = () => {
      return new Promise((resolve, reject) => {
        const form = convertToFormData(formData.value)

        api
          .post(
            `${apiUrl.value}/${formData.value.id}?filters=${JSON.stringify({
              get_all: true,
            })}`,
            form,
            {
              headers: {
                'Content-Type': 'multipart/form-data',
              },
            },
          )
          .then((res) => {
            resolve(res)
          })
          .catch((err) => {
            reject(err)
          })
      })
    }

    const convertToFormData = (data: any, parentKey = '') => {
      const formData = new FormData()

      const appendToFormData = (value: any, key: any) => {
        const finalKey = parentKey ? `${parentKey}[${key}]` : key

        if (value === null || value === undefined) {
          formData.append(finalKey, '')
        }
        // Handle File objects
        else if (value instanceof File) {
          formData.append(finalKey, value)
        }
        // Handle Arrays
        else if (Array.isArray(value)) {
          value.forEach((item, index) => {
            if (typeof item === 'object' && item !== null) {
              const nestedFormData = convertToFormData(item, `${finalKey}[${index}]`)
              for (const [nestedKey, nestedValue] of nestedFormData.entries()) {
                formData.append(nestedKey, nestedValue)
              }
            } else {
              formData.append(`${finalKey}[${index}]`, item)
            }
          })
        }
        // Handle Objects
        else if (typeof value === 'object' && value !== null) {
          const nestedFormData = convertToFormData(value, finalKey)
          for (const [nestedKey, nestedValue] of nestedFormData.entries()) {
            formData.append(nestedKey, nestedValue)
          }
        }
        // Handle primitive values
        else {
          formData.append(finalKey, value)
        }
      }

      for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
          appendToFormData(data[key], key)
        }
      }

      return formData
    }

    return {
      apiUrl,
      formData,
      showFormData,
      hidePipelineStageField,
      query,
      pagination,
      view,
      kanbanColumn,
      kanbanBasis,
      kanbanData,
      kanbanMeta,
      kanbanOptions,
      statusOptions,
      statusBasis,
      exportFileName,
      exportFileType,
      exportRowCount,
      mediaId,
      rowData,
      nodeData,
      listData,
      filters,
      defaultFilters,
      isLoading,
      formType,
      fetchData,
      fetchMetaData,
      resetForm,
      saveData,
      exportData,
      editData,
      detailData,
      formDialog,
      pristine,
      isDirty,
      selectedList,
      scrollRef,
      convertToFormData,
      currentlySaved,
      childFormDialog,
      importData,
    }
  })
}
