import type { MomentType } from '@/lib/data/types';
import { getLabelIcon } from './getLabelIcon';

export const generateTags = (moment: MomentType) => {
  return [
    { iconName: getLabelIcon(moment.budget), label: moment.budget },
    { iconName: getLabelIcon(moment.duration), label: moment.duration },
    { iconName: getLabelIcon(moment.location), label: moment.location },
    { iconName: getLabelIcon(moment.timeOfDay), label: moment.timeOfDay },
    { iconName: getLabelIcon(moment.type), label: moment.type },
  ];
};
