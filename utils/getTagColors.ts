// Function to get tag colors based on the label
export const getTagColors = (label: string) => {
  // Budget tags
  if (['Free', 'Low', 'Medium', 'High'].includes(label)) {
    return 'bg-green-100 text-green-700';
  }
  // Duration tags
  if (
    ['1-2 Hours', '2-3 Hours', '3-4 Hours', 'Half Day', 'Full Day'].includes(
      label
    )
  ) {
    return 'bg-blue-100 text-blue-700';
  }
  // Location tags
  if (['Indoor', 'Outdoor'].includes(label)) {
    return 'bg-purple-100 text-purple-700';
  }
  // Time tags
  if (['Daytime', 'Nighttime', 'Any Time'].includes(label)) {
    return 'bg-orange-100 text-orange-700';
  }
  // Special gradient effect for type tags (anything else)
  return 'bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20';
};
