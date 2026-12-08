import { api } from '../../../conf/Api'

export interface Offer {
  id: number
  name: string
  code: string
  discountPercentage: number
}

export async function getOffers(): Promise<Offer[]> {
  const { data } = await api.get<Offer[]>('/offers')
  return data
}
