import { useCallback, useState } from 'react';

// Custom hook that manages a boolean toggle state.
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue((current) => !current), []);

  return { value, toggle, setValue } as const;
}
