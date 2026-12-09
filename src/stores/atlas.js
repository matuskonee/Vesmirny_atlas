import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import objects from '../data/objects.json'
import missions from '../data/missions.json'

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
export const MAX_COMPARE = 3

export const useAtlasStore = defineStore('atlas', () => {
  // state
  const favorites = ref(load('atlas-favorites', []))
  const ratings = ref(load('atlas-ratings', {}))
  const compareIds = ref(load('atlas-compare', []))
  const typeFilter = ref('všetky')
  const search = ref('')
  const onlyFavorites = ref(false)

  // trvalé ukladanie do localStorage
  watch(favorites, v => localStorage.setItem('atlas-favorites', JSON.stringify(v)), { deep: true })
  watch(ratings, v => localStorage.setItem('atlas-ratings', JSON.stringify(v)), { deep: true })
  watch(compareIds, v => localStorage.setItem('atlas-compare', JSON.stringify(v)), { deep: true })

  // getters
  const types = computed(() => ['všetky', ...new Set(objects.map(o => o.type))])
  const filteredObjects = computed(() =>
    objects.filter(o =>
      (typeFilter.value === 'všetky' || o.type === typeFilter.value) &&
      o.name.toLowerCase().includes(search.value.trim().toLowerCase()) &&
      (!onlyFavorites.value || favorites.value.includes(o.id))
    )
  )
  const comparedObjects = computed(() => compareIds.value.map(id => objects.find(o => o.id === id)).filter(Boolean))

  // actions
  const getObject = id => objects.find(o => o.id === id)
  const isFavorite = id => favorites.value.includes(id)
  const toggleFavorite = id => {
    favorites.value = isFavorite(id) ? favorites.value.filter(f => f !== id) : [...favorites.value, id]
  }
  const isCompared = id => compareIds.value.includes(id)
  const toggleCompare = id => {
    if (isCompared(id)) compareIds.value = compareIds.value.filter(c => c !== id)
    else if (compareIds.value.length < MAX_COMPARE) compareIds.value = [...compareIds.value, id]
  }
  const setRating = (id, value) => { ratings.value = { ...ratings.value, [id]: value } }
  const clearCompare = () => { compareIds.value = [] }
  const resetFilters = () => { typeFilter.value = 'všetky'; search.value = ''; onlyFavorites.value = false }

  return {
    objects, missions, favorites, ratings, compareIds, typeFilter, search, onlyFavorites,
    types, filteredObjects, comparedObjects,
    getObject, isFavorite, toggleFavorite, isCompared, toggleCompare, setRating, clearCompare, resetFilters
  }
})
