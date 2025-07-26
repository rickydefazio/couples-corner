// Function to get icon name based on the label
export const getLabelIcon = (label: string): string => {
  // Budget tags
  if (['Free', 'Low', 'Medium', 'High'].includes(label)) {
    return 'CircleDollarSign';
  }
  // Duration tags
  if (
    ['1-2 Hours', '2-3 Hours', '3-4 Hours', 'Half Day', 'Full Day'].includes(
      label
    )
  ) {
    return 'Clock';
  }
  // Location tags
  if (['Indoor', 'Outdoor'].includes(label)) {
    if (label === 'Indoor') return 'Home';
    return 'MapPin';
  }
  // Time tags
  if (['Daytime', 'Nighttime', 'Flexible'].includes(label)) {
    if (label === 'Daytime') return 'Sun';
    if (label === 'Nighttime') return 'Moon';
    return 'ArrowUpDown';
  }
  // Type tags - map common types to appropriate icons
  const typeIconMap: Record<string, string> = {
    Nature: 'Leaf',
    Cooking: 'UtensilsCrossed',
    Recreation: 'Palette',
    Adventure: 'Car',
    Wellness: 'HeartPulse',
    Community: 'HelpingHand',
    Entertainment: 'Film',
    Learning: 'BookOpen',
    Projects: 'Hammer',
    Games: 'Gamepad2',
    Intimacy: 'Heart',
    Reading: 'Book',
    Sports: 'Trophy',
    Drinks: 'Wine',
    Playful: 'Smile',
  };

  return typeIconMap[label] || 'Heart'; // Default fallback
};
