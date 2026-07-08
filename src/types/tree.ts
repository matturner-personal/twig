export type Language = 'en' | 'cz'

export type TreeStatus = 'ready' | 'coming-soon'

export interface LocalizedText {
  en: string
  cz: string
}

export interface TreePart {
  id: string
  label: LocalizedText
  shortDescription: LocalizedText
  x: number
  y: number
  labelX: number
  labelY: number
  mobileLabelX?: number
  mobileLabelY?: number
}

export interface Tree {
  id: string
  commonName: LocalizedText
  latinName: string
  family: LocalizedText
  image: string
  imageReady: boolean
  status: TreeStatus
  shortDescription: LocalizedText
  habitat: LocalizedText
  seasonalClue: LocalizedText
  recognitionTips: LocalizedText[]
  parts: TreePart[]
  altText?: LocalizedText
}
