import { toRefs, reactive } from 'vue'
import { getDicts } from './request'

/**
 * 获取字典数据
 * @param dictType 字典类型
 * @returns 字典数据响应式对象
 */
export function useDict(...dictTypes: string[]) {
  const result = reactive<Record<string, any[]>>({})

  for (const dictType of dictTypes) {
    result[dictType] = []
    getDicts(dictType).then((resp: any) => {
      result[dictType] = resp.data.map((p: any) => ({
        label: p.dictLabel,
        value: p.dictValue,
        elTagType: p.listClass,
        elTagClass: p.cssClass
      }))
    })
  }

  return toRefs(result) as any
}

/**
 * 获取字典数据（异步版本）
 * @param dictType 字典类型
 * @returns Promise
 */
export async function getDictData(dictType: string): Promise<any[]> {
  const resp = await getDicts(dictType)
  return resp.data.map((p: any) => ({
    label: p.dictLabel,
    value: p.dictValue,
    elTagType: p.listClass,
    elTagClass: p.cssClass
  }))
}
