import { createList } from '@/db/lists';
import { addItem } from '@/db/items';
import { DEFAULT_LIST_COLOR } from '@/theme';

// Два примера при первой установке: список на казахском и на русском (язык интерфейса не важен).
const EXAMPLES: { title: string; items: string[] }[] = [
  { title: 'Үйге азық-түлік', items: ['Сүт', 'Нан', 'Жұмыртқа', 'Тауық еті', 'Күріш', 'Қант', 'Шай', 'Картоп', 'Сәбіз', 'Қызанақ', 'Қияр', 'Ірімшік'] },
  { title: 'Продукты на неделю', items: ['Молоко', 'Хлеб', 'Яйца', 'Куриное филе', 'Гречка', 'Сахар', 'Чай', 'Картофель', 'Морковь', 'Помидоры', 'Огурцы', 'Сыр'] },
];

export async function createExampleLists(): Promise<void> {
  for (const ex of EXAMPLES) {
    const listId = await createList(ex.title, DEFAULT_LIST_COLOR);
    for (const title of ex.items) {
      await addItem({ listId, title, qty: null, unit: null, categoryId: null });
    }
  }
}
