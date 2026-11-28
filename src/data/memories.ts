import type { MemoryRecord } from '../types'

export const memories: MemoryRecord[] = [
  {
    id: 'm01',
    year: null,
    title: 'Khởi đầu',
    subtitle: 'Ảnh lịch sử đang chờ bàn giao',
    alt: 'Khung ảnh DEMO cho ký ức khởi đầu',
    position: [-9, 4, -48],
    size: [7.2, 4.05],
    order: 1,
    featured: true,
  },
  {
    id: 'm02',
    year: null,
    title: 'Một chặng phát triển',
    subtitle: 'Nội dung chưa được UMC xác nhận',
    alt: 'Khung ảnh DEMO cho một chặng phát triển',
    position: [10, 5, -58],
    size: [7.2, 4.05],
    order: 2,
    featured: true,
  },
  {
    id: 'm03',
    year: null,
    title: 'Những con người đồng hành',
    subtitle: 'Nội dung chưa được UMC xác nhận',
    alt: 'Khung ảnh DEMO cho ký ức tập thể',
    position: [-12, 1, -72],
    size: [7.2, 4.05],
    order: 3,
    featured: true,
  },
  {
    id: 'm04',
    year: null,
    title: 'Hướng tới tương lai',
    subtitle: 'Nội dung chưa được UMC xác nhận',
    alt: 'Khung ảnh DEMO cho ký ức hiện tại',
    position: [8, 8, -88],
    size: [7.2, 4.05],
    order: 4,
    featured: true,
  },
]

export const showConfig = {
  durationSec: 55,
  openingSec: 5,
  finalMode: 'fadeBlack' as const,
  featuredMemoryIds: memories.map((memory) => memory.id),
}
